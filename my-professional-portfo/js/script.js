document.addEventListener('DOMContentLoaded', () => {

    // --- PRELOADER (ገጹ ከመከፈቱ በፊት የሚታይ) ---
    const preloader = document.getElementById('preloader');
    // ገጹ በሙሉ (ምስሎችን ጨምሮ) ሲጫን ይህ ይስራ
    window.addEventListener('load', () => {
        if (preloader) {
            // 'hidden' የሚል class በመጨመር እንዲጠፋ አድርግ
            preloader.classList.add('hidden');
        }
    });

    // --- DARK & LIGHT THEME TOGGLE (የቀንና የማታ ገጽታ መቀየሪያ) ---
    const themeToggle = document.getElementById('theme-toggle');
    const htmlEl = document.documentElement; // <html> ኤለመንቱን ለመምረጥ

    // ገጽታውን የሚቀይር ተግባር (function)
    const applyTheme = (theme) => {
        htmlEl.className = theme; // <html> ላይ 'light' ወይም 'dark' class አድርግ
        // እንደ ገጽታው آئкоኑን (icon) ቀይር
        themeToggle.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        // ምርጫውን በብራውዘር ውስጥ አስቀምጥ (save)
        localStorage.setItem('theme', theme);
    };

    // ከዚህ በፊት የተቀመጠ (saved) ምርጫ ካለ እሱን ተጠቀም
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);

    // የመቀየሪያ ቁልፉ ሲጫን...
    themeToggle.addEventListener('click', () => {
        // አሁን ያለው 'light' ከሆነ ወደ 'dark'፣ 'dark' ከሆነ ወደ 'light' ቀይር
        const newTheme = htmlEl.classList.contains('light') ? 'dark' : 'light';
        applyTheme(newTheme);
    });

    // --- HEADER SCROLL EFFECT (ስክሮል ሲደረግ Header ላይ የሚፈጠር ለውጥ) ---
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        // ተጠቃሚው ከ 50 ፒክሰል በላይ ስክሮል ካደረገ...
        if (window.scrollY > 50) {
            header.classList.add('scrolled'); // 'scrolled' class ጨምር
        } else {
            header.classList.remove('scrolled'); // 'scrolled' class አንሳ
        }
    });

    // --- SMOOTH REVEAL ON SCROLL (ስክሮል ሲደረግ ክፍሎች በስሱ እንዲታዩ) ---
    // IntersectionObserver ኤለመንቶች ስክሪን ላይ መታየታቸውን ይከታተላል
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // ኤለመንቱ ስክሪን ላይ መታየት ከጀመረ...
            if (entry.isIntersecting) {
                entry.target.classList.add('visible'); // 'visible' class ጨምርበት (ይህ CSS ላይ አኒሜሽኑን ያስጀምራል)
                observer.unobserve(entry.target); // አንዴ ከታየ በኋላ መከታተሉን አቁም
            }
        });
    }, {
        threshold: 0.15, // ኤለመንቱ 15% ሲታይ አኒሜሽኑ ይጀምር
    });

    // 'reveal' የሚል class ያላቸውን ሁሉንም ኤለመንቶች ምረጥ
    const elementsToReveal = document.querySelectorAll('.reveal');
    elementsToReveal.forEach(element => {
        revealObserver.observe(element); // እያንዳንዱን መከታተል ጀምር
    });
});