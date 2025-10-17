/**
 * Script para la landing page de InduMetalTech S.A.S.
 * Desarrollado por Áurea Web — https://aurea-web.com
 * Todos los derechos reservados
 */

document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const header = document.querySelector('.header');
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav ul');
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    const ctaButton = document.querySelector('.cta-button');
    const form = document.getElementById('quote-form');
    
    // Control del header al hacer scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Menú móvil
    menuToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        nav.classList.toggle('show');
    });
    
    // Cerrar menú al hacer clic en un enlace (en móvil)
    document.querySelectorAll('.nav a').forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                menuToggle.classList.remove('active');
                nav.classList.remove('show');
            }
        });
    });
    
    // Animaciones al hacer scroll
    function checkScroll() {
        const windowHeight = window.innerHeight;
        const windowTop = window.scrollY;
        const windowBottom = windowTop + windowHeight;
        
        animateElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top + windowTop;
            const elementBottom = elementTop + element.offsetHeight;
            
            // Verificar si el elemento está en el viewport
            if (elementBottom >= windowTop && elementTop <= windowBottom) {
                element.classList.add('animated');
            }
        });
    }
    
    // Verificar animaciones al cargar y al hacer scroll
    window.addEventListener('load', checkScroll);
    window.addEventListener('scroll', checkScroll);
    
    // Efecto de brillo en el título del hero
    const heroTitleSpan = document.querySelector('.hero-title span');
    if (heroTitleSpan) {
        setTimeout(() => {
            heroTitleSpan.classList.add('animated');
        }, 1000);
    }
    
    // Animación del botón CTA
    ctaButton.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
    });
    
    ctaButton.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
    
    // Manejo del formulario
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener datos del formulario
            const formData = new FormData(form);
            const name = formData.get('name');
            const company = formData.get('company');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Validación básica
            if (!name || !company || !email || !message) {
                alert('Por favor, complete todos los campos del formulario.');
                return;
            }
            
            // Simulación de envío (en un caso real, aquí iría una petición AJAX)
            const submitButton = form.querySelector('.submit-button');
            const originalText = submitButton.textContent;
            
            submitButton.textContent = 'Enviando...';
            submitButton.disabled = true;
            
            setTimeout(() => {
                alert('¡Gracias por su solicitud! Nos pondremos en contacto con usted pronto.');
                form.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 2000);
        });
    }
    
    // Smooth scroll para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Efectos de hover en tarjetas de servicios
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Efectos de hover en elementos de la galería
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.03)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Inicializar animaciones al cargar
    checkScroll();
});
