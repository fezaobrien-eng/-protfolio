document.addEventListener('DOMContentLoaded', () => {
    // Cursor Glow follow
    const glow = document.querySelector('.cursor-glow');
    document.addEventListener('mousemove', (e) => {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
    });

    // Reveal animations on scroll
    const sections = document.querySelectorAll('section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        observer.observe(section);
    });

    // Adding animation classes via JS for better control
    const cards = document.querySelectorAll('.skill-card, .goal-item, .card.glass');
    cards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });

    // Interactive skill cards - Navigation
    const skillCards = document.querySelectorAll('.skill-card');
    skillCards.forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
            const skillName = card.querySelector('h3').textContent.toLowerCase().trim()
                .replace(/[&\/\\#,+()$~%.'":*?<>{} ]/g, '-')
                .replace(/-+/g, '-');

            // Special cases for filenames if needed
            let fileName = `${skillName}.html`;
            if (skillName === 'web-tech') fileName = 'web-tech.html';
            if (skillName === 'digital-design') fileName = 'digital-design.html';
            if (skillName === 'online-platforms') fileName = 'online-platforms.html';
            if (skillName === 'digital-marketing') fileName = 'digital-marketing.html';
            if (skillName === 'systems-web-management') fileName = 'systems-management.html';
            if (skillName === 'social-media-strategy') fileName = 'social-media-strategy.html';
            if (skillName === 'problem-solving') fileName = 'problem-solving.html';
            if (skillName === 'logical-thinking-analysis') fileName = 'logical-thinking.html';

            window.location.href = fileName;
        });
    });
});
