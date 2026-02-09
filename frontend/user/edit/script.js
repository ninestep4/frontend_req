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
            $("#name").val(sessionStorage.getItem("user"));
            $("#phone").val(response.data.phone);
            $("#title").val(response.data.title);
            $("#location").val(response.data.location);
            $("#description").val(response.data.description);
            $("#image").attr("src", imgUrl + response.data.attachments[0].file_path);
        },
        error: function (xhr, status, error) {
            console.log(xhr.responseText);
            console.log(status);
            console.log(error);
        }
    });
}

function submit() { 
    let date = $("#date").val();
    let phone = $("#phone").val();
    let title = $("#title").val();
    let location = $("#location").val();
    let description = $("#description").val();

    let formData = new FormData();
    formData.append("_method", "PUT");
    formData.append("date", date);
    formData.append("phone", phone);
    formData.append("title", title);
    formData.append("location", location);
    formData.append("description", description);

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
                    title: "แก้ไขคำแจ้งซ่อมเรียบร้อย",
                    icon: "success",
                    timer: 1500,
                });
                window.location.href = "../history/index.php";
            } else {
                Swal.fire({
                    title: "แก้ไขคำแจ้งซ่อมไม่สำเร็จ",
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
