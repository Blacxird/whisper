<?php
// Copy this file to config.php on the server and fill in the key. Never commit config.php.
return [
  'api_key'      => '',                  // Anthropic API key (sk-ant-...)
  'model'        => 'claude-sonnet-5-5', // model used for every request
  'max_tokens'   => 8000,
  'access_code'  => '',                  // optional: if set, visitors must enter it once per session
  'hourly_limit' => 20,                  // requests per visitor IP per hour
  'daily_limit'  => 300,                 // requests for the whole site per day
];
