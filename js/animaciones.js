window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.opacity = '0';
    } else {
        header.style.opacity = '1';
    }
});
