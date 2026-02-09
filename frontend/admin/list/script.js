$(document).ready(function () {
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
                        <div class="glass h-100 shadow-lg rounded-4 border-0 overflow-hidden">
                            <div class="glass-body py-3 px-3">
                                <div class="d-flex align-items-start gap-3">
                                    <!-- รูปภาพหลัก -->
                                    <div class="flex-shrink-0 rounded-3 border bg-light" style="width:110px; height:110px; display:flex; align-items:center; justify-content:center; overflow:hidden;">
                                        <img 
                                            src="${(item.attachments && item.attachments.length > 0 && item.attachments[0].file_path)
                        ? (imgUrl + item.attachments[0].file_path)
                        : (imgUrl + 'attachments/default.png')
                    }"
                                            alt="รูปอุปกรณ์"
                                            style="width:100%;height:100%;object-fit:cover;"
                                        />
                                    </div>
                                    <div class="flex-grow-1">
                                        <div class="mb-2">
                                            <div class="mb-1 d-flex align-items-center gap-2">
                                         
                                                <span class="ms-auto small text-muted">
                                                    <i class="bi bi-calendar-event me-1"></i> วันที่แจ้ง: ${item.date}
                                                </span>
                                            </div>
                                            <div class="mb-1">
                                                <span class="fw-bold text-primary"><i class="bi bi-person-fill me-1"></i>ผู้แจ้ง:</span>
                                                <span>${item.user.name}</span>
                                            </div>
                                            <div class="mb-1">
                                                <span class="fw-bold text-success"><i class="bi bi-tools me-1"></i>อุปกรณ์:</span>
                                                <span>${item.title}</span>
                                            </div>
                                            <div class="mb-1">
                                                <span class="fw-bold text-info"><i class="bi bi-geo-alt-fill me-1"></i>สถานที่:</span>
                                                <span>${item.location}</span>
                                            </div>
                                            <div class="mb-1">
                                                <span class="fw-bold text-warning"><i class="bi bi-card-text me-1"></i>รายละเอียด:</span>
                                                <span class="text-break">${item.description}</span>
                                            </div>

                                            <div class="mb-1 d-flex align-items-center gap-2">
                                                <span class="badge fs-6 px-2 py-1 ${item.status === 'pending' ? 'bg-warning text-dark' :
                                                    item.status === 'in_progress' ? 'bg-info text-dark' :
                                                        item.status === 'completed' ? 'bg-success' :
                                                            item.status === 'cancelled' ? 'bg-danger' :
                                                                'bg-secondary'
                                                }">
                                                    <i class="bi bi-dot"></i>
                                                    ${item.status === 'pending' ? 'รอดำเนินการ' :
                                                        item.status === 'in_progress' ? 'กำลังดำเนินการ' :
                                                            item.status === 'completed' ? 'เสร็จสิ้น' :
                                                                item.status === 'cancelled' ? 'ยกเลิก' :
                                                                    'รอดำเนินการ'
                                                    }
                                                </span>
                                                
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="glass-footer bg-transparent border-0 pt-0 pb-3 px-3">
                                <div class="d-flex gap-2 justify-content-end">
                                    <a class="btn btn-outline-primary btn-sm px-4 rounded-pill shadow-sm" href="${'../view_request/index.php?id=' + item.id}">
                                        <i class="bi bi-eye me-1"></i>ดูรายละเอียด
                                    </a>
                                </div>
                            </div>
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
