// ==========================================
// 1. شاشة التحميل (Preloader)
// ==========================================
window.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }
    }, 800);
});

// ==========================================
// 2. نظام التبديل بين الوضع الليلي والنهاري (Dark / Light Mode)
// ==========================================
const themeToggleBtn = document.getElementById('theme-toggle');
const bodyElement = document.body;

if (themeToggleBtn) {
    const iconElement = themeToggleBtn.querySelector('i');
    themeToggleBtn.addEventListener('click', function() {
        bodyElement.classList.toggle('dark-mode');
        
        if (bodyElement.classList.contains('dark-mode')) {
            if (iconElement) {
                iconElement.classList.remove('fa-moon');
                iconElement.classList.add('fa-sun');
            }
        } else {
            if (iconElement) {
                iconElement.classList.remove('fa-sun');
                iconElement.classList.add('fa-moon');
            }
        }
    });
}

// ==========================================
// 3. التحكم بالقائمة الجانبية للموبايل (Mobile Sidebar Toggle)
// ==========================================
const menuBtn = document.getElementById('menu-btn');
const navLinksContainer = document.querySelector('.nav-links');

if (menuBtn && navLinksContainer) {
    menuBtn.addEventListener('click', function() {
        navLinksContainer.classList.toggle('active');
        const icon = menuBtn.querySelector('i');
        
        if (navLinksContainer.classList.contains('active')) {
            if (icon) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            }
        } else {
            if (icon) {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        }
    });

    // إغلاق القائمة تلقائياً عند النقر على أي رابط بداخلها
    navLinksContainer.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinksContainer.classList.remove('active');
            const icon = menuBtn.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    });
}