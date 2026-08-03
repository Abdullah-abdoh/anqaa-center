// 1. إخفاء شاشة التحميل (Preloader) فور اكتمال تحميل الصفحة
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    preloader.style.opacity = '0';
    setTimeout(() => {
        preloader.style.display = 'none';
    }, 500);
});

// 2. نظام التبديل بين الوضع الليلي والنهاري (Dark / Light Mode)
const themeToggleBtn = document.getElementById('theme-toggle');
const bodyElement = document.body;
const iconElement = themeToggleBtn.querySelector('i');

themeToggleBtn.addEventListener('click', function() {
    bodyElement.classList.toggle('dark-mode');
    
    // تبديل شكل الأيقونة بين القمر والشمس
    if (bodyElement.classList.contains('dark-mode')) {
        iconElement.classList.remove('fa-moon');
        iconElement.classList.add('fa-sun');
    } else {
        iconElement.classList.remove('fa-sun');
        iconElement.classList.add('fa-moon');
    }
});