// Saytni pastga tushirganda navbarni qoraytirish
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = '#000000';
        navbar.style.boxShadow = '0 2px 10px rgba(68, 214, 44, 0.2)';
    } else {
        navbar.style.backgroundColor = '#000000';
        navbar.style.boxShadow = 'none';
    }
});