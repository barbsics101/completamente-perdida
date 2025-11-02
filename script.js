// script.js
document.addEventListener('DOMContentLoaded', function() {
    const nav = document.querySelector('nav');
    const toggleButton = document.createElement('button');
    
    toggleButton.textContent = '\u2630'; // ☰;
    toggleButton.style.display = 'none'; // Oculta o botão por padrão

    nav.parentNode.insertBefore(toggleButton, nav);

    // Exibir o botão em dispositivos móveis
    function adjustMenu() {
        if (window.innerWidth <= 768) {
            toggleButton.style.display = 'block';
            nav.style.display = 'none'; // Oculta o nav
        } else {
            toggleButton.style.display = 'none';
            nav.style.display = 'block'; // Mostra o nav
        }
    }

    toggleButton.addEventListener('click', function() {
        if (nav.style.display === 'block') {
            nav.style.display = 'none';
        } else {
            nav.style.display = 'block';
        }
    });

    window.addEventListener('resize', adjustMenu);
    adjustMenu(); // Chama a função ao carregar a página
});