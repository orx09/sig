// ================================
// INICIALIZACIÓN
// ================================
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initScrollToTop();
    initSectionAnimations();
    initSmoothScroll();
});

// ================================
// PARTÍCULAS DE FONDO
// ================================
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 40;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 4 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 20}s`;
        particle.style.animationDuration = `${Math.random() * 10 + 15}s`;
        
        particlesContainer.appendChild(particle);
    }
}

// ================================
// BOTÓN SCROLL TO TOP
// ================================
function initScrollToTop() {
    // Crear botón
    const scrollBtn = document.createElement('div');
    scrollBtn.classList.add('scroll-to-top');
    document.body.appendChild(scrollBtn);
    
    // Mostrar/ocultar según scroll
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });
    
    // Funcionalidad de scroll
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ================================
// ANIMACIONES DE SECCIONES
// ================================
function initSectionAnimations() {
    const sections = document.querySelectorAll('.term-section');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.6s ease';
        observer.observe(section);
    });
}

// ================================
// SCROLL SUAVE PARA ENLACES
// ================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ================================
// EFECTO PARALLAX EN SCROLL
// ================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // Efecto parallax en partículas
    const particles = document.querySelectorAll('.particle');
    particles.forEach((particle, index) => {
        const speed = 0.1 + (index % 5) * 0.05;
        particle.style.transform = `translateY(${scrolled * speed}px)`;
    });
    
    // Efecto en hero section
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        heroSection.style.transform = `translateY(${scrolled * 0.3}px)`;
        heroSection.style.opacity = 1 - (scrolled * 0.002);
    }
});

// ================================
// HIGHLIGHT AL COPIAR TEXTO
// ================================
document.addEventListener('copy', (e) => {
    const selection = window.getSelection().toString();
    
    if (selection.length > 0) {
        showNotification('Texto copiado al portapapeles', 'info');
    }
});

// ================================
// SISTEMA DE NOTIFICACIONES
// ================================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${type === 'success' ? '✓' : type === 'info' ? 'ℹ' : '⚠'}</span>
            <span class="notification-message">${message}</span>
        </div>
    `;
    
    // Estilos
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #00ff88 0%, #00cc66 100%)' : 
                     type === 'info' ? 'var(--gradient-1)' : 
                     'linear-gradient(135deg, #ff9800 0%, #ff6600 100%)'};
        color: var(--dark);
        padding: 18px 28px;
        border-radius: 15px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideInRight 0.5s ease;
        font-weight: 600;
        font-size: 14px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 3000);
}

// ================================
// RESALTAR SECCIONES AL HOVER
// ================================
document.querySelectorAll('.term-section').forEach(section => {
    section.addEventListener('mouseenter', () => {
        section.style.boxShadow = '0 0 50px rgba(0, 240, 255, 0.4)';
    });
    
    section.addEventListener('mouseleave', () => {
        section.style.boxShadow = '';
    });
});

// ================================
// ANIMACIONES CSS ADICIONALES
// ================================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 12px;
    }
    
    .notification-icon {
        font-size: 20px;
        font-weight: bold;
    }
`;
document.head.appendChild(style);

// ================================
// IMPRIMIR TÉRMINOS Y CONDICIONES
// ================================
function printTerms() {
    window.print();
}

// Agregar botón de imprimir (opcional)
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        printTerms();
    }
});

// ================================
// BÚSQUEDA RÁPIDA EN TÉRMINOS
// ================================
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault();
        showNotification('Usa Ctrl+F o Cmd+F para buscar en la página', 'info');
    }
});

// ================================
// LOG DE CONSOLA
// ================================
console.log('%c⚡ AuraStep - Términos y Condiciones', 'color: #00f0ff; font-size: 20px; font-weight: bold;');
console.log('%cDocumento legal actualizado: 23 de noviembre de 2024', 'color: #ff00ff; font-size: 14px;');

// ================================
// DETECCIÓN DE PERFORMANCE
// ================================
if (navigator.connection && navigator.connection.saveData) {
    document.body.classList.add('reduce-motion');
    
    const reduceMotionStyle = document.createElement('style');
    reduceMotionStyle.textContent = `
        .reduce-motion * {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
        }
    `;
    document.head.appendChild(reduceMotionStyle);
}