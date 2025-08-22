// Mobile Navigation
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
});

// WhatsApp Contact Function
function contactWhatsApp(service) {
    // INSTRUCCIONES: Reemplaza con tu número real (formato: 52 + área + número)
    const phoneNumber = '52XXXXXXXXXX';
    
    const messages = {
        general: '¡Hola! Me interesa conocer más sobre sus servicios de accesorios automotrices.',
        polarizado: '¡Hola! Me interesa el servicio de polarizado automotriz. ¿Podrían darme información?',
        alarmas: '¡Hola! Quisiera información sobre sistemas de alarma para mi vehículo.',
        carplay: '¡Hola! Me interesa la instalación de CarPlay/Android Auto.',
        audio: '¡Hola! Busco mejorar el sistema de audio de mi vehículo.',
        camaras: '¡Hola! Me interesa instalar cámaras de reversa.',
        accesorios: '¡Hola! Quisiera conocer qué accesorios automotrices tienen disponibles.',
        nosotros: '¡Hola! Me gustaría conocer más sobre su empresa y experiencia.',
        contacto: '¡Hola! Me gustaría hacer una consulta sobre sus servicios.',
        float: '¡Hola! Me interesa conocer más sobre sus servicios.'
    };

    const message = messages[service] || messages.general;
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
}

// Smooth scrolling for navigation
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Navbar style on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

/*
INSTRUCCIONES PARA PERSONALIZAR:

1. WHATSAPP (línea 23):
   - Reemplaza '52XXXXXXXXXX' con tu número real
   - Ejemplo: '528141234567' para Monterrey

2. MENSAJES (líneas 25-35):
   - Personaliza los mensajes según prefieras
   - Agrega/quita servicios según necesites

FUNCIONES INCLUIDAS:
✅ Navegación móvil responsive
✅ Integración con WhatsApp
✅ Navegación suave entre secciones
✅ Efecto en navbar al hacer scroll
*/
