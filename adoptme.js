function validateForm(event) {
    event.preventDefault();

    const form = event.target;

    const fullname = form.fullname.value.trim();
    const phone = form.phone.value.trim();
    const currentPets = form.current_pets.value.trim();
    const agreement = form.agreement.checked;

    // ตรวจสอบชื่อ-นามสกุล
    if (fullname === "") {
        alert("กรุณากรอกชื่อ-นามสกุลผู้ติดต่อ");
        form.fullname.focus();
        return;
    }

    // ตรวจสอบเบอร์ติดต่อ
    if (phone === "") {
        alert("กรุณากรอกเบอร์ผู้ติดต่อ");
        form.phone.focus();
        return;
    }

    // ตรวจสอบจำนวนสัตว์เลี้ยง
    if (currentPets === "") {
        alert("กรุณากรอกจำนวนสัตว์เลี้ยงที่มีอยู่ปัจจุบัน");
        form.current_pets.focus();
        return;
    }

    const petsNum = Number(currentPets);
    if (isNaN(petsNum) || !Number.isInteger(petsNum) || petsNum < 0 || petsNum > 100) {
        alert("จำนวนสัตว์เลี้ยงต้องเป็นตัวเลขระหว่าง 0 ถึง 100 เท่านั้น");
        form.current_pets.focus();
        return;
    }

    // ตรวจสอบ checkbox รับทราบ
    if (!agreement) {
        alert("กรุณารับทราบว่าการส่งแบบฟอร์มนี้เป็นการแจ้งความสนใจ โดยไม่รับรองการได้รับอุปการะสุนัข");
        return;
    }

    alert("ส่งแบบฟอร์มเรียบร้อยแล้ว ขอบคุณที่สนใจรับอุปการะน้องหมา");
    form.submit();
}

document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");
    if (form) {
        form.addEventListener("submit", validateForm);
    }
});
