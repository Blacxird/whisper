#!/usr/bin/env python3
"""Build both Jarvis pages from the live artifact list.

Usage: python3 -I build.py [list_artifacts_result_file ...]
Each file is a saved list_artifacts result (JSON with an "artifacts" array, optional text before it).
With no files, the previous rows.json is reused. Writes index.html (master) and web/index.html (public).
"""
import json, re, sys, base64, datetime, os
HERE = os.path.dirname(os.path.abspath(__file__))
SELF_IDS = {"Hts6BJX8qZubXLDJjT97xc"}          # master page (excluded from its own list)

def ingest(paths):
    rows = {r["id"]: r for r in json.load(open(f"{HERE}/rows.json"))}
    fresh = {}
    for p in paths:
        t = open(p).read()
        i = t.index('{"artifacts"')
        for a in json.JSONDecoder().raw_decode(t[i:])[0]["artifacts"]:
            rid = a["url"].rsplit("/", 1)[-1]
            fresh[rid] = {"title": a["title"], "type": a.get("type_title") or "Page",
                          "date": a["updated_at"][:10], "id": rid}
    if fresh:
        rows = fresh   # the live list is the source of truth
    return list(rows.values())

CATS = [
 ("Mr. Coach", r"mr\.? coach"), ("TELURE KIT", r"telure"), ("Bapsule", r"bapsule"),
 ("Wind (VAWT / BWC)", r"vawt|bwc|wind charger"), ("TSV-01", r"tsv-01"),
 ("Scooter / E-mobility", r"scooter|e-bicycle|e-rider|article 14|doom"),
 ("Hot-fire / Nozzle rigs", r"hot-fire|nozzle|qt-0000|cold-flow|manthanam|riser test|rotary test|stepper|viv |electrolysis"),
 ("Website & SEO", r"website|blacxird\.com|homepage|site copy|about page|404|seo|source code|visibility fix|hf page|social audit|blog calendar|access tiers|registration|builds section"),
 ("Startup Hub / Makerspace", r"startup hub|makerspace|bootcamp|membership|mou|schools|dpiit|nda|board resolution|offer letter|startup watch"),
 ("Marketing & Posters", r"poster|ad\b|instagram|linkedin|carousel|banner|diwali|factory floor|loop|visiting card|letterhead|catalogue|rate card|lead|growth kit|amazon|demo video|film|every part|on-site|3d printing|machine enclosure|built by students"),
 ("Finance & Quotes", r"quotation|quote|bom|bill of materials|cash|hdfc|rfq|work order|estimate|cost|screws|operations dashboard|bid pack|tn colleges|tender|vattakottai"),
 ("Workbench / Electronics", r"workbench|tool board"),
 ("Morning Briefs", r"morning brief"), ("Concepts & Misc", r"."),
]
def cat(t):
    t = t.lower()
    return next(n for n, p in CATS if re.search(p, t))

# ---- public edition: allow-list of project / model / simulation / 3D-print artifacts ----
PUB_TYPES = {"Page", "Design", "Slides"}
PUB_IN = re.compile(r"mr\.? coach|tsv-01|vawt|bwc-01|wind charger|telure kit|nozzle|hot-fire|cold-flow|manthanam|electrolysis|riser test|viv |scooter|article 14|doom e-rider|smart cook|piezo|bx-sb|filament stand|mudguard|forklift simulator|flower knotting|coin machine|workbench requirement simulation|3d printing|electronics workbench|simulat|3d concept|concept model", re.I)
PUB_OUT = re.compile(r"client|offer|quot|morning brief|bapsule|virutcham|mimi|paws|otherwise yantra|vattakottai|dynamech|jarvis|website|poster|diwali|visiting|dpiit|pitch|catalogue|makerspace|startup|404|access tiers|registration|homepage|about page|workboard|factory floor|loop|meta ad|portfolio template|theme|rate card|nda|invoice|bom\b|rfq|mou|tool board|instagram|cover|rockrider|mudguard|bicycle|spatio|flower|coin machine|workbench", re.I)
def public_ok(r):
    t = r["title"]
    if r["type"] not in PUB_TYPES: return False
    if re.search(r"3d printing", t, re.I): return not re.search(r"offer|quot", t, re.I)   # capability showcase
    return bool(PUB_IN.search(t)) and not PUB_OUT.search(t)

def js(rows):
    out = [[r["title"], r["type"], r["date"], r["id"], cat(r["title"])] for r in rows]
    return json.dumps(out, ensure_ascii=False).replace("<", "\\u003c")

def must(t, old, new):
    assert old in t, "template drift: " + old[:50]
    return t.replace(old, new, 1)

def web_edition(t):
    t = must(t, "<title>Jarvis for Blacxird</title>", "<title>Blacxird Projects Lab</title>")
    t = must(t, 'content="Jarvis"', 'content="Projects Lab"')
    t = must(t, "<h1>Jarvis</h1>", "<h1>Projects Lab</h1>")
    t = must(t, "for Blacxird · master memory of every artifact", "models, simulations, 3D prints and the skills behind them")
    t = must(t, '<span><b id="nMem">0</b> memories</span>', '<span><b id="nSkill">0</b> skills</span><span hidden><b id="nMem">0</b></span>')
    t = must(t, '<button type="button" id="memBtn">', '<button type="button" id="memBtn" hidden>')
    t = must(t, "const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);", "const db=null,user=null;")
    t = must(t, 'const LS=\'jarvis-blacxird-v1\'', 'const LS=\'blacxird-lab-v1\'')
    # welcome + suggestions
    a = t.index("const b=addMsg('jarvis',`Good day"); b = t.index("`,false);", a) + len("`,false);")
    t = t[:a] + "const b=addMsg('jarvis',`Welcome to the Blacxird projects lab. Browse **${CAT.length} projects, models, simulations and 3D prints**, or ask me what each one is. Skills on show: ${SKILLS.map(s=>s[0]+' ('+s[1]+')').join(', ')}.`,false);" + t[b:]
    t = must(t, "['Where is the latest Morning Brief?','Everything we have for Bapsule','List all quotations and BOMs','Which Mr. Coach version is newest?','Remember that ']",
             "['Show me the simulations','What 3D printed or 3D concept models are here?','Everything on Mr. Coach','Which projects use Arduino or electronics?']")
    t = must(t, "$('nProj').textContent=projects.length;", "$('nProj').textContent=projects.length;const SKILLS=[['Simulation',/simulat/i],['3D printing',/3d print|filament/i],['3D concept models',/3d concept|concept model|scale model|miniature|concept/i],['Electronics and Arduino',/wiring|controller|workbench|arduino/i],['Mechanism design',/coach|rig|folder|folding|mudguard|forklift/i],['Presentation boards',/boards|portfolio sheet/i]].map(([n,re])=>[n,CAT.filter(a=>re.test(a.title)).length]).filter(x=>x[1]);$('nSkill').textContent=SKILLS.length;")
    # system prompt
    a = t.index("function system(){"); b = t.index("const tools=[")
    t = t[:a] + """function system(){
  const lines=CAT.map(a=>`${a.id}|${a.title}|${a.type}|${a.date}|${a.proj}`).join('\\n');
  return `You are the guide for the Blacxird projects lab, a public showcase of prototypes, models, simulations and 3D prints. Be concise, friendly and accurate.
You know ONLY each item's title, type, date and group from the index below, not its contents. Say so if asked for details, link the item, and never invent specs.
You do not know and must not discuss company internal information: finances, prices, quotations, clients, contracts, staff, plans or operations. If asked, say you only cover the projects shown here and suggest contacting Blacxird directly. Do not guess contact details.
Link items as markdown: [title](https://claude.ai/artifact/<id>). Group long answers by project, newest first. Prefer calling find_artifacts for lookups.
Today is ${new Date().toISOString().slice(0,10)}.

INDEX (id|title|type|date|group):
${lines}`;
}
""" + t[b:]
    a = t.index("const tools=["); b = t.index("let curBubble")
    t = t[:a] + "const tools=[\n {name:'find_artifacts',description:'Search the project index by keywords. Returns up to 25 matches with url.',inputSchema:{type:'object',properties:{query:{type:'string'}},required:['query']},execute:async i=>find(i.query)}\n];\n" + t[b:]
    t = must(t, "Message Jarvis", "Ask about a project")
    t = t.replace("Jarvis", "Lab guide")
    return t

def main():
    rows = ingest(sys.argv[1:])
    rows = [r for r in rows if r["id"] not in SELF_IDS]
    rows.sort(key=lambda r: r["date"], reverse=True)
    json.dump(rows, open(f"{HERE}/rows.json", "w"), ensure_ascii=False)
    icon = "data:image/png;base64," + base64.b64encode(open(f"{HERE}/icon.png", "rb").read()).decode()
    tpl = open(f"{HERE}/template.html").read()
    sync = datetime.datetime.utcnow().strftime("%d %b %Y %H:%M UTC")
    master = must(tpl, "for Blacxird · master memory of every artifact", f"for Blacxird · master memory of every artifact · synced {sync}")
    master = master.replace("__ICON__", icon).replace("__CATALOG__", js(rows))
    open(f"{HERE}/index.html", "w").write(master)
    pub = [r for r in rows if public_ok(r)]
    web = web_edition(tpl).replace("__ICON__", icon).replace("__CATALOG__", js(pub))
    os.makedirs(f"{HERE}/web", exist_ok=True)
    open(f"{HERE}/web/index.html", "w").write(web)
    print(f"master {len(rows)} artifacts, public {len(pub)}")
    for r in pub: print("  ", r["type"][:3], r["title"])
main()
