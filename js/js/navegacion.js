document.addEventListener('DOMContentLoaded', () => {
    const enlaces = document.querySelectorAll('.nav-anclas a');
    const secciones = document.querySelectorAll('main section[id]');

    window.addEventListener('scroll', () => {
        let actual = '';
        secciones.forEach(sec => {
            const top = sec.offsetTop - 120;
            if (window.scrollY >= top) {
                actual = sec.id;
            }
        });

        enlaces.forEach(a => {
            const href = a.getAttribute('href').replace('#', '');
            a.classList.toggle('activo', href === actual);
        });
    }, { passive: true });
});