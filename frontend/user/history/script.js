$(document).ready(function () {
    // Reserved for history page interactions.
    getHistory();
});

function getHistory() {
    $.ajax({
        url: baseUrl + "api/maintenance-requests",
        type: "GET",
        headers: {
            "Authorization": "Bearer " + sessionStorage.getItem("token")
        },
        success: function (response) {
            console.log(response);
            if (response.data.length > 0) {
                $("#history-list").html(response.data.map(item => `
                    <div class="col-12 col-md-6 col-lg-4">
                        <div class="glass h-100">
                            <div class="glass-body">
                                <div class="d-flex align-items-start gap-3">
                                    <!-- รูปภาพ -->
                                    <img src="${(item.attachments && item.attachments.length > 0 && item.attachments[0].file_path)
                                ? (imgUrl + item.attachments[0].file_path)
                                : (imgUrl + 'attachments/default.png')}" alt="รูปอุปกรณ์" class="rounded" style="width:108px;height:108px;object-fit:cover;">
                                    <div>
                                        <!-- ชื่ออุปกรณ์ -->
                                        <h3 class="h6 mb-1">ชื่ออุปกรณ์: <span class="text-body">${item.title}</span></h3>
                                        <!-- สถานที่ -->
                                        <div class="text-muted mb-1">สถานที่: <span class="text-body">${item.location}</span></div>
                                        <!-- รายละเอียด -->
                                        <div class="mb-2">รายละเอียด: <span class="text-body">${item.description}</span></div>
                                        <!-- วันที่สร้าง -->
                                        <div class="text-muted mb-1">วันที่สร้าง: <span class="text-body">${item.date}</span></div>
                                        <!-- สถานะ -->
                                        <span class="badge ${
                                            item.status === 'pending' ? 'bg-warning' :
                                            item.status === 'in_progress' ? 'bg-info text-dark' :
                                            item.status === 'completed' ? 'bg-success' :
                                            item.status === 'cancelled' ? 'bg-danger' :
                                            'bg-secondary'
                                        }">สถานะ: 
                                        ${item.status === 'pending' ? 'รอดำเนินการ' :
                                            item.status === 'in_progress' ? 'กำลังดำเนินการ' :
                                                item.status === 'completed' ? 'เสร็จสิ้น' :
                                                    item.status === 'cancelled' ? 'ยกเลิก' :
                                                        'รอดำเนินการ'}</span>
                                    </div>
                                </div>
                            </div>
                            ${item.status === 'pending' ? `
                            <div class="glass-footer bg-transparent border-0 pt-0">
                                <div class="d-flex gap-2 justify-content-end">
                                    <a class="btn btn-outline-primary btn-sm" href="../edit/index.php?id=${item.id}">แก้ไข</a>
                                    <button class="btn btn-outline-danger btn-sm" onclick="cancelRequest(${item.id})">ยกเลิก</button>
                                </div>
                            </div>
                            ` : ''}
                        </div>
                    </div>
            `).join(""));
            } else {
                $("#history-list").html(`
                    <div class="glass h-100">
                        <div class="glass-body">
                            <div class="text-center">
                                <p class="text-muted">ไม่มีประวัติคำแจ้งซ่อม</p>
                            </div>
                        </div>
                    </div>
                `);
            }

        }
    });
}

function cancelRequest(id) {
    Swal.fire({
        title: "ยกเลิกคำแจ้งซ่อม",
        text: "คุณต้องการยกเลิกคำแจ้งซ่อมนี้หรือไม่",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
    }).then((result) => {
        if (result.isConfirmed) {
            $.ajax({
                url: baseUrl + "api/maintenance-requests/" + id,
                type: "DELETE",
                headers: {
                    "Authorization": "Bearer " + sessionStorage.getItem("token")
                },
                success: function (response) {
                    console.log(response);
                    if (response.success) {
                        Swal.fire({
                            title: "ยกเลิกคำแจ้งซ่อมเรียบร้อย",
                            icon: "success",
                            timer: 1500,
                        });
                        getHistory();
                    } else {
                        Swal.fire({
                            title: "ยกเลิกคำแจ้งซ่อมไม่สำเร็จ",
                            icon: "error",
                        });
                    }
                },
                error: function (xhr, status, error) {
                    console.log(xhr.responseText);
                    console.log(status);
                    console.log(error);
                }
            });
        }
    });
    
}
