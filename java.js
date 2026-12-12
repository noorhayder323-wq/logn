// الوصول إلى عنصر النموذج وعنصر رسالة الحالة من صفحة HTML باستخدام الـ ID
const form = document.getElementById('contactForm');
const statusMessage = document.getElementById('formMessage');

// التحقق من وجود النموذج في الصفحة الحالية قبل إضافة الحدث
if (form) {
    // الاستماع لحدث إرسال النموذج (submit)
    form.addEventListener('submit', function(event) {
        // منع الصفحة من إعادة التحميل التلقائي عند الإرسال
        event.preventDefault();

        // جلب القيم المدخلة من الحقول وإزالة المسافات الزائدة باستخدام trim()
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        // شرط التحقق: إذا كان أحد الحقول فارغاً
        if (name === '' || email === '' || subject === '' || message === '') {
            statusMessage.textContent = 'يرجى ملء جميع الحقول المطلوبة قبل الإرسال.';
            statusMessage.style.color = '#b00020'; // لون أحمر داكن للتنبيه
        } else {
            // إذا كانت جميع الحقول ممتلئة، نعرض رسالة نجاح ونفرغ الحقول
            statusMessage.textContent = 'شكراً لكِ ' + name + '، تم استلام رسالتك بنجاح وسنتواصل معك قريباً.';
            statusMessage.style.color = '#1b5e20'; // لون أخضر داكن للنجاح
            form.reset();
        }
    });
}