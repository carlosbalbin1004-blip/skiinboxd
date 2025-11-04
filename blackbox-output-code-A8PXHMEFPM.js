// Parallax en hero
window.addEventListener('scroll', () => {
    const heroImage = document.querySelector('.hero-image img');
    const scrollY = window.scrollY;
    heroImage.style.transform = `translateY(${scrollY * 0.15}px)`;
});

// Reveal on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
        }
    });
});

document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});

// Test de estilo
document.getElementById('style-test').addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const profile = `Estilo: ${formData.get('occasion')} - Colores: ${formData.get('colors')} - Prioridad: ${formData.get('priority')}`;
    document.getElementById('profile').textContent = profile;
    document.getElementById('results').style.display = 'block';
    // Simula guardar en localStorage
    localStorage.setItem('styleProfile', profile);
});