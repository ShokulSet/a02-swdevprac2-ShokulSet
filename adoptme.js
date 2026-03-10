function validateForm(event) {
    event.preventDefault();

    var form = event.target;

    var fullname = form.fullname.value.trim();
    var phone = form.phone.value.trim();
    var currentPets = form.current_pets.value.trim();
    var agreement = form.agreement.checked;

    // ข้อ 2: ชื่อ-นามสกุล ห้ามว่าง
    if (fullname === "") {
        alert("กรุณากรอกชื่อ-นามสกุลผู้ติดต่อ");
        form.fullname.focus();
        return;
    }

    // ข้อ 2: เบอร์ติดต่อ ห้ามว่าง
    if (phone === "") {
        alert("กรุณากรอกเบอร์ผู้ติดต่อ");
        form.phone.focus();
        return;
    }

    // ข้อ 3: จำนวนสัตว์เลี้ยง ต้องมีค่า และเป็นตัวเลข 0-100
    var petsNum = Number(currentPets);
    if (currentPets === "" || isNaN(petsNum) || petsNum < 0 || petsNum > 100) {
        alert("จำนวนสัตว์เลี้ยงที่มีอยู่ปัจจุบันต้องเป็นตัวเลขระหว่าง 0 ถึง 100 เท่านั้น");
        form.current_pets.focus();
        return;
    }

    // ข้อ 4: ต้อง check checkbox รับทราบ
    if (!agreement) {
        alert("กรุณารับทราบว่าการส่งแบบฟอร์มนี้เป็นการแจ้งความสนใจ โดยไม่รับรองการได้รับอุปการะสุนัข");
        return;
    }

    form.submit();
}

document.addEventListener("DOMContentLoaded", function () {
    var form = document.querySelector("form");
    if (form) {
        form.addEventListener("submit", validateForm);
    }
});
