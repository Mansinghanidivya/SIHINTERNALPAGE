document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('get-started-btn');
    button.addEventListener('click', () => {
        alert("Thank you for choosing Neurolab! We’ll guide you to the next steps.");
    });

    // Optional: Animate sections on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.workflow, .features, .about-us, .security').forEach(section => {
        observer.observe(section);
    });
});
