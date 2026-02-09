$(document).ready(function () {
   $("#name").val(sessionStorage.getItem("user"));
});


function submit()  {
    const date = $("#date").val();
    const phone = $("#phone").val();
    const title = $("#title").val();
    const location = $("#location").val();
    const description = $("#description").val();
    const attachments = $("#attachments")[0].files;

    // Validate required fields
    let errors = [];
    if (!date || !phone || !title || !location || !description) {
        errors.push("กรุณากรอกข้อมูลให้ครบถ้วน");
    }
    if (errors.length > 0) {
        Swal.fire({
            title: errors.join("\n"),
            icon: "error"
        });
        return;
    }

    let formData = new FormData();
    formData.append("date", date);
    formData.append("phone", phone);
    formData.append("title", title);
    formData.append("location", location);
    formData.append("description", description);
    for (let i = 0; i < attachments.length; i++) {
        formData.append("attachments[]", attachments[i]);
    }

    $.ajax({
        url: baseUrl + "api/maintenance-requests",
        type: "POST",
        headers: {
            "Authorization": "Bearer " + sessionStorage.getItem("token"),
        },
        data: formData,
        processData: false,
        contentType: false,
        success: function (response) {
            console.log(response);

            if (response.success) {
                Swal.fire({
                    title: "ส่งคำแจ้งซ่อมเรียบร้อย",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false
                }).then(() => {
                    window.location.href = "../history/index.php";
                });
                setTimeout(function() {
                    window.location.href = "../history/index.php";
                }, 1600);
            } else {
                Swal.fire({
                    title: "ส่งคำแจ้งซ่อมไม่สำเร็จ",
                    icon: "error",
                });
            }
        },
        error: function (xhr, status, error) {
            Swal.fire({
                title: "ส่งคำแจ้งซ่อมไม่สำเร็จ",
                icon: "error",
            });
        }
    });
}

