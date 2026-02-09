<?php
declare(strict_types=1);

require_once __DIR__ . '/../../../includes/app.php';
require_once __DIR__ . '/../../../includes/session.php';

require_access_token();

$title = 'รายการคำแจ้งซ่อม';
$base = base_url();
$page_script = $base . '/frontend/admin/list/script.js';

require_once __DIR__ . '/../../../includes/header.php';
?>

<script src="script.js"></script>

<section class="glass shadow-sm border-0">
    <div class="glass-body">
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
            <h2 class="h4 mb-0">รายการแจ้งซ่อม</h2>
        </div>

        <div class="row g-3" id="history-list">
        </div>
    </div>
</section>

<?php require_once __DIR__ . '/../../../includes/footer.php'; ?>
