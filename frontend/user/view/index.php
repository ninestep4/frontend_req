<?php
declare(strict_types=1);

require_once __DIR__ . '/../../../includes/app.php';
require_once __DIR__ . '/../../../includes/session.php';

require_access_token();

$requests = [];
$requestId = $_GET['id'] ?? '';
$request = null;

foreach ($requests as $item) {
    if ($item['id'] === $requestId) {
        $request = $item;
        break;
    }
}

$title = 'รายละเอียดคำแจ้งซ่อม';
$base = base_url();
$page_script = $base . '/frontend/user/view/script.js';
require_once __DIR__ . '/../../../includes/header.php';
?>

<section class="card shadow-sm border-0">
    <div class="card-body">
        <h2 class="h4 mb-3">รายละเอียดคำแจ้งซ่อม</h2>
        <?php if (!$request): ?>
            <div class="alert alert-danger mb-3" role="alert">ไม่พบคำแจ้งซ่อม</div>
            <a class="btn btn-outline-secondary" href="<?= $base ?>/frontend/user/history/">กลับ</a>
        <?php else: ?>
            <div class="row g-3">
                <div class="col-md-6">
                    <label class="form-label">ชื่อ-นามสกุล</label>
                    <input class="form-control" type="text" value="<?= htmlspecialchars($request['name']) ?>" disabled>
                </div>
                <div class="col-md-6">
                    <label class="form-label">เบอร์ติดต่อ</label>
                    <input class="form-control" type="text" value="<?= htmlspecialchars($request['student_id']) ?>" disabled>
                </div>
                <div class="col-md-6">
                    <label class="form-label">สถานที่/หน่วยงาน</label>
                    <input class="form-control" type="text" value="<?= htmlspecialchars($request['faculty']) ?>" disabled>
                </div>
                <div class="col-md-6">
                    <label class="form-label">ค่าใช้จ่ายโดยประมาณ</label>
                    <input class="form-control" type="text" value="<?= htmlspecialchars($request['amount']) ?> บาท" disabled>
                </div>
                <div class="col-md-6">
                    <label class="form-label">วันที่ส่ง</label>
                    <input class="form-control" type="text" value="<?= htmlspecialchars(date('d/m/Y H:i', strtotime($request['created_at']))) ?>" disabled>
                </div>
                <div class="col-md-6">
                    <label class="form-label">สถานะ</label>
                    <input class="form-control" type="text" value="<?= htmlspecialchars(status_label($request['status'])) ?>" disabled>
                </div>
                <div class="col-12">
                    <label class="form-label">อาการเสีย/รายละเอียด</label>
                    <textarea class="form-control" rows="4" disabled><?= htmlspecialchars($request['reason']) ?></textarea>
                </div>
                <div class="col-12">
                    <label class="form-label">หมายเหตุช่าง</label>
                    <textarea class="form-control" rows="3" disabled><?= htmlspecialchars($request['admin_note'] ?: '-') ?></textarea>
                </div>
                <div class="col-12">
                    <label class="form-label">รูป/เอกสารประกอบ</label>
                    <?php if (!empty($request['documents'])): ?>
                        <div class="list-group">
                            <?php foreach ($request['documents'] as $doc): ?>
                                <a class="list-group-item list-group-item-action" href="<?= $base ?>/<?= htmlspecialchars($doc) ?>" target="_blank">ดูไฟล์</a>
                            <?php endforeach; ?>
                        </div>
                    <?php else: ?>
                        <div class="text-muted">ไม่มีไฟล์แนบ</div>
                    <?php endif; ?>
                </div>
                <div class="col-12 d-flex gap-2">
                    <a class="btn btn-outline-primary" href="<?= $base ?>/frontend/user/edit/?id=<?= urlencode($request['id']) ?>">แก้ไข</a>
                    <a class="btn btn-primary" href="<?= $base ?>/frontend/user/history/">กลับ</a>
                </div>
            </div>
        <?php endif; ?>
    </div>
</section>

<?php require_once __DIR__ . '/../../../includes/footer.php'; ?>
