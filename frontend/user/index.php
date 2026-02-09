<?php
declare(strict_types=1);

require_once __DIR__ . '/../../includes/app.php';
require_once __DIR__ . '/../../includes/session.php';

require_access_token();

header('Location: ' . base_url() . '/frontend/user/history/');
exit;
