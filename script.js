// Add some interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for sections (if needed in future)
    const sections = document.querySelectorAll('.section');

    // Add click animation to skills
    const skills = document.querySelectorAll('.skill');
    skills.forEach(skill => {
        skill.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });

    // Add hover effect to contact links
    const contactLinks = document.querySelectorAll('.contact a');
    contactLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.color = '#00f2fe';
        });
        link.addEventListener('mouseleave', function() {
            this.style.color = '#4facfe';
        });
    });

    // Animate sections on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});
