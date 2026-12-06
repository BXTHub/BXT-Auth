<?php
// Run from lib/php/:
//   php example.php

require_once __DIR__ . '/bxtauth.php';

$BXTAuthApp = new BXTAuth\api("your_app_name", "your_owner_id");
$BXTAuthApp->init();
echo "Initialized! Session: " . ($_SESSION['sessionid'] ?? '') . PHP_EOL;

if ($BXTAuthApp->login("username", "password")) {
    echo "Logged in as: " . ($_SESSION['user_data']['username'] ?? '') . PHP_EOL;
} else {
    echo "Login failed." . PHP_EOL;
}
