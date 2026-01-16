document.addEventListener("DOMContentLoaded", function () {

    const typedHero = new Typed('.typing-text-hero', {
        strings: ['Frontend Developer', 'Web Developer', 'React Developer'],
        typeSpeed: 70,
        backSpeed: 50,
        backDelay: 1000,
        loop: true
    });

    
    const typedAbout = new Typed('.typing-text-about', {
        strings: ['Passionate Frontend Developer', 'UI/UX Enthusiast', 'JavaScript Lover'],
        typeSpeed: 60,
        backSpeed: 50,
        backDelay: 1000,
        loop: true
    });

    const heroContent = document.querySelector('.hero-content');
    setTimeout(() => {
        heroContent.classList.add('fade-in');
    }, 300);

    const aboutSection = document.querySelector('.about');
    const aboutObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, { threshold: 0.4 });
    aboutObserver.observe(aboutSection);

    
    const skillSection = document.querySelector('.skills-section');
    const skillObserver = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
            const bars = document.querySelectorAll('.progress-bar');
            bars.forEach(bar => {
                const value = bar.getAttribute('data-value');
                bar.style.width = value + '%';
            });
            skillObserver.unobserve(skillSection);
        }
    }, { threshold: 0.5 });
    skillObserver.observe(skillSection);

});
