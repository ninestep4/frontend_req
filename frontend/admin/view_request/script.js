let params = new URLSearchParams(document.location.search);
let id = params.get("id");

$(document).ready(function () {
    getRequest(id);
});

function getRequest(id) {
    $.ajax({
        url: baseUrl + "api/maintenance-requests/" + id,
        type: "GET",
        headers: {
            "Authorization": "Bearer " + sessionStorage.getItem("token")
        },
        success: function (response) {
            console.log(response);
            $("#date").val(response.data.date);
            $("#name").val(response.data.user.name);
            $("#phone").val(response.data.phone);
            $("#title").val(response.data.title);
            $("#location").val(response.data.location);
            $("#description").val(response.data.description);
            if (response.data.attachments && response.data.attachments.length > 0 && response.data.attachments[0].file_path) {
                $("#image").attr("src", imgUrl + response.data.attachments[0].file_path);
            } else {
                $("#image").attr("src", imgUrl + "attachments/default.png");
            }
            $("#status").val(response.data.status);

            let cancelButton = `<button class="btn btn-outline-danger" onclick="cancelRequest(${id})">ยกเลิก</button>`;
            $("#cancel-button").html(cancelButton);
        },
        error: function (xhr, status, error) {
            console.log(xhr.responseText);
            console.log(status);
            console.log(error);
        }
    });
}

function submit() { 

    let status = $("#status").val();

    let formData = new FormData();
    formData.append("_method", "PUT");
    formData.append("status", status);

    $.ajax({
        url: baseUrl + "api/maintenance-requests/" + id,
        type: "POST",
        headers: {
            "Authorization": "Bearer " + sessionStorage.getItem("token")
        },
        data: formData,
        processData: false,           // Add this line!
        contentType: false,           // Remain as false for FormData
        success: function (response) {
            console.log(response);
            if (response.success) {
                Swal.fire({
                    title: "ดำเนินการคำแจ้งซ่อมเรียบร้อย",
                    icon: "success",
                    timer: 1500,
                });
                window.location.href = "../list/index.php";
            } else {
                Swal.fire({
                    title: "ดำเนินการคำแจ้งซ่อมไม่สำเร็จ",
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
                            showConfirmButton: false
                        }).then(() => {
                            window.location.href = "../list/index.php";
                        });
                        setTimeout(function() {
                            window.location.href = "../list/index.php";
                        }, 1600);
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
