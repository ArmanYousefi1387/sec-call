document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contactForm");
    
    // اصلاح باگ فاصله اضافی در نام رویداد
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        // دریافت مقادیر فرم (اصلاح باگ فاصله اضافی در IDها و استفاده از trim برای حذف فاصله‌های اول و آخر)
        const formData = {
            fullname: document.getElementById("fullname").value.trim(),
            company: document.getElementById("company").value.trim(),
            phone: document.getElementById("phone").value.trim(),
            email: document.getElementById("email").value.trim(),
            message: document.getElementById("message").value.trim()
        };

        // اعتبارسنجی اولیه و لاگ در کنسول
        console.log("اطلاعات فرم برای ارسال: ", formData);

        // بررسی پر بودن فیلدهای اجباری
        if (!formData.fullname || !formData.phone || !formData.email || !formData.message) {
            alert("لطفاً تمامی فیلدهای ضروری را به درستی تکمیل کنید.");
            return;
        }

        // در اینجا می‌توانید متد ارسال به API خود را پیاده‌سازی کنید
        // به عنوان مثال با استفاده از fetch
        /*
        fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        })
        .then(response => response.json())
        .then(data => {
            console.log('Success:', data);
        })
        .catch((error) => {
            console.error('Error:', error);
        });
        */

        // پیام موفقیت برای کاربر
        alert("درخواست شما با موفقیت ثبت شد. کارشناسان ما به زودی با شما تماس می‌گیرند.");
        contactForm.reset();
    });
});