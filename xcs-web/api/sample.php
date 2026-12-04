<?php
// Server-side proxy to the Claude (Anthropic Messages) API. The API key never reaches the browser.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function out($code,$arr){http_response_code($code);echo json_encode($arr);exit;}
if($_SERVER['REQUEST_METHOD']!=='POST')out(405,['error'=>'method']);
$cfgFile=__DIR__.'/config.php';
$cfg=is_file($cfgFile)?(include $cfgFile):[];
if(!is_array($cfg)||empty($cfg['api_key']))out(503,['error'=>'not_configured']);
$raw=file_get_contents('php://input',false,null,0,6*1024*1024);
$in=json_decode($raw,true);
if(!is_array($in)||!isset($in['prompt'])||!is_string($in['prompt']))out(400,['error'=>'bad_request']);
if(strlen($in['prompt'])>20000)out(413,['error'=>'too_long']);
if(!empty($cfg['access_code'])&&!hash_equals((string)$cfg['access_code'],(string)($in['code']??'')))out(401,['error'=>'code']);
// same-site requests only
$host=$_SERVER['HTTP_HOST']??'';$org=$_SERVER['HTTP_ORIGIN']??'';
if($org!==''&&parse_url($org,PHP_URL_HOST)!==preg_replace('/:\d+$/','',$host))out(403,['error'=>'origin']);
// rate limits (file based): per IP per hour, whole site per day
$dir=__DIR__.'/.rate';if(!is_dir($dir)){@mkdir($dir,0700,true);@file_put_contents($dir.'/.htaccess',"Require all denied\n");}
function bump($file,$limit){
  $now=time();$f=@fopen($file,'c+');if(!$f)return true;flock($f,LOCK_EX);
  $d=json_decode(stream_get_contents($f),true);if(!is_array($d)||$d['exp']<$now)$d=['n'=>0,'exp'=>$now+($limit[1])];
  $ok=$d['n']<$limit[0];if($ok)$d['n']++;ftruncate($f,0);rewind($f);fwrite($f,json_encode($d));flock($f,LOCK_UN);fclose($f);return $ok;}
$ip=$_SERVER['REMOTE_ADDR']??'0';
if(!bump($dir.'/ip-'.md5($ip).'-'.date('YmdH'),[(int)($cfg['hourly_limit']??20),3600]))out(429,['error'=>'rate']);
if(!bump($dir.'/site-'.date('Ymd'),[(int)($cfg['daily_limit']??300),86400]))out(429,['error'=>'rate']);
$content=[];
if(!empty($in['image'])&&is_string($in['image'])){
  if(strlen($in['image'])>4*1024*1024)out(413,['error'=>'image']);
  $bin=base64_decode($in['image'],true);if($bin===false)out(400,['error'=>'image']);
  $mime=(substr($bin,0,3)==="\xFF\xD8\xFF")?'image/jpeg':((substr($bin,0,4)==="\x89PNG")?'image/png':null);
  if(!$mime)out(400,['error'=>'image']);
  $content[]=['type'=>'image','source'=>['type'=>'base64','media_type'=>$mime,'data'=>$in['image']]];
}
$content[]=['type'=>'text','text'=>$in['prompt']];
$body=json_encode(['model'=>$cfg['model']??'claude-sonnet-5-5','max_tokens'=>(int)($cfg['max_tokens']??8000),'messages'=>[['role'=>'user','content'=>$content]]]);
@set_time_limit(180);
$ch=curl_init('https://api.anthropic.com/v1/messages');
curl_setopt_array($ch,[CURLOPT_POST=>true,CURLOPT_POSTFIELDS=>$body,CURLOPT_RETURNTRANSFER=>true,CURLOPT_TIMEOUT=>170,CURLOPT_CONNECTTIMEOUT=>10,
  CURLOPT_HTTPHEADER=>['content-type: application/json','x-api-key: '.$cfg['api_key'],'anthropic-version: 2023-06-01']]);
$res=curl_exec($ch);$code=curl_getinfo($ch,CURLINFO_RESPONSE_CODE);curl_close($ch);
if($res===false)out(502,['error'=>'upstream']);
$j=json_decode($res,true);
if($code===429)out(429,['error'=>'rate']);
if($code>=400||!isset($j['content']))out(502,['error'=>'upstream','status'=>$code]);
$text='';foreach($j['content'] as $b){if(($b['type']??'')==='text')$text.=$b['text'];}
out(200,['text'=>$text]);
