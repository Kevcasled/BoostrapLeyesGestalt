// ===================================
// Theme Switcher (Modo Oscuro/Claro)
// ===================================

/**
 * Cambia entre modo claro y oscuro
 */
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-bs-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    const icon = document.getElementById('theme-icon');
    
    // Aplicar nuevo tema
    html.setAttribute('data-bs-theme', newTheme);
    icon.textContent = newTheme === 'light' ? '🌙' : '☀️';
    
    // Guardar preferencia en localStorage
    localStorage.setItem('theme', newTheme);
}

// ===================================
// Inicialización al cargar la página
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    
    // Cargar tema guardado
    const savedTheme = localStorage.getItem('theme') || 'light';
    const icon = document.getElementById('theme-icon');
    document.documentElement.setAttribute('data-bs-theme', savedTheme);
    icon.textContent = savedTheme === 'light' ? '🌙' : '☀️';
    
    // Cerrar navbar en móvil al hacer clic en un enlace
    const navLinks = document.querySelectorAll('.nav-link');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse.classList.contains('show')) {
                navbarCollapse.classList.remove('show');
            }
        });
    });
    
    // Mensaje de bienvenida en consola (opcional)
    console.log('%c🎨 Leyes de Gestalt - Bootstrap Project', 'color: #6366f1; font-size: 16px; font-weight: bold;');
    console.log('%cProyecto educativo - 2DAW - Centre d\'Estudis Monlau', 'color: #666; font-size: 12px;');
});
