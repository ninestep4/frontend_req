<?php
declare(strict_types=1);

require_once __DIR__ . '/../../../includes/app.php';
require_once __DIR__ . '/../../../includes/session.php';

require_access_token();

$title = 'ดูรายละเอียดคำแจ้งซ่อม';

require_once __DIR__ . '/../../../includes/header.php';
?>

<script src="script.js"></script>

<section class="glass shadow-sm border-0">
    <div class="glass-body">
        <div class="mb-3">
            <h2 class="h4 mb-1">ดูรายละเอียดคำแจ้งซ่อม</h2>
            <p class="text-muted mb-0">กรอกข้อมูลให้ครบถ้วน พร้อมแนบรูปหรือเอกสารที่เกี่ยวข้อง</p>
        </div>
        <div class="row g-3">
            <div class="col-md-4">
                <label class="form-label" for="date">วันที่แจ้งซ่อม</label>
                <input class="form-control" type="date" name="date" id="date"  disabled>
            </div>
            <div class="col-md-4">
                <label class="form-label" for="name">ชื่อ-นามสกุล</label>
                <input class="form-control" type="text" name="name" id="name" disabled>
            </div>
            <div class="col-md-4">
                <label class="form-label" for="phone">เบอร์ติดต่อ</label>
                <input class="form-control" type="text" name="phone" id="phone" maxlength="10" pattern="\d{10}"  oninput="if(this.value.length>10)this.value=this.value.slice(0,10);" disabled>
            </div>
            <div class="col-12">
                <label class="form-label" for="title">สิ่งที่ชำรุด</label>
                <input class="form-control" type="text" name="title" id="title"  disabled>
            </div>
            <div class="col-12">
                <label class="form-label" for="location">สถานที่/หน่วยงาน</label>
                <input class="form-control" type="text" name="location" id="location" disabled>
            </div>
            <div class="col-12">
                <label class="form-label" for="description">อาการเสีย/รายละเอียด</label>
                <textarea class="form-control" name="description" id="description" rows="4" disabled></textarea>
            </div>
            <div class="col-12">
                <label class="form-label" for="image">รูปภาพ</label>
                <p><img src="" id="image" alt="รูปภาพ" class="img-fluid" style="width: 260px; height: 260px; object-fit: cover;"></p>
            </div>
            
            <hr>

            <div class="col-12">
                <label class="form-label" for="status">สถานะ</label>
                <select class="form-select" name="status" id="status">
                    <option value="pending">รอดำเนินการ</option>
                    <option value="in_progress">กำลังดำเนินการ</option>
                    <option value="completed">เสร็จสิ้น</option>
                </select>
            </div>
            
            <div class="col-12 d-flex gap-2 justify-content-end">
                <button class="btn btn-primary" onclick="submit()">
                    บันทึก
                </button>
                <div id="cancel-button"></div>

                <a href="<?= base_url() ?>/frontend/admin/list/" class="btn btn-outline-secondary">กลับ</a>
            </div>
        </div>
    </div>
</section>

<?php require_once __DIR__ . '/../../../includes/footer.php'; ?>
