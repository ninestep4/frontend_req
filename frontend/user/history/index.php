<?php
declare(strict_types=1);

require_once __DIR__ . '/../../../includes/app.php';
require_once __DIR__ . '/../../../includes/session.php';

require_access_token();

$title = 'คำแจ้งซ่อมของฉัน';
$requests = [];
$myRequests = $requests;

usort($myRequests, fn($a, $b) => strcmp($b['created_at'], $a['created_at']));

$success = $_GET['success'] ?? '';
$error = $_GET['error'] ?? '';
$base = base_url();
$page_script = $base . '/frontend/user/history/script.js';

require_once __DIR__ . '/../../../includes/header.php';
?>

<section class="glass shadow-sm border-0">
    <div class="glass-body">
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
            <h2 class="h4 mb-0">ประวัติคำแจ้งซ่อม</h2>
            <a class="btn btn-primary" href="<?= $base ?>/frontend/user/create/">เพิ่มคำแจ้งซ่อม</a>
        </div>

        <div class="row g-3" id="history-list">
        </div>
    </div>
</section>

<?php require_once __DIR__ . '/../../../includes/footer.php'; ?>
