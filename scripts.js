// ================================
// INICIALIZACIÓN
// ================================
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initStepGrid();
    initScrollEffects();
    initNavigation();
    initPiezoDemo();
    initCounters();
    initProductCards();
    initContactForm();
    initAnimationsOnScroll();
});

// ================================
// PARTÍCULAS DE FONDO
// ================================
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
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
// GRID DE PASOS ANIMADO
// ================================
function initStepGrid() {
    const stepGrid = document.getElementById('stepGrid');
    const gridSize = 24; // 6x4 grid
    
    for (let i = 0; i < gridSize; i++) {
        const tile = document.createElement('div');
        tile.classList.add('step-tile');
        stepGrid.appendChild(tile);
    }
    
    // Animación aleatoria de activación
    setInterval(() => {
        const tiles = document.querySelectorAll('.step-tile');
        const randomTile = tiles[Math.floor(Math.random() * tiles.length)];
        
        randomTile.classList.add('active');
        
        setTimeout(() => {
            randomTile.classList.remove('active');
        }, 600);
    }, 300);
    
    // Activación al hacer click
    stepGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('step-tile')) {
            e.target.classList.add('active');
            
            setTimeout(() => {
                e.target.classList.remove('active');
            }, 600);
        }
    });
}

// ================================
// EFECTOS DE SCROLL
// ================================
function initScrollEffects() {
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// ================================
// NAVEGACIÓN
// ================================
function initNavigation() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Toggle menú móvil
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Cerrar menú al hacer click en un link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Scroll suave para links internos
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ================================
// DEMO PIEZOELÉCTRICO
// ================================
function initPiezoDemo() {
    const piezoDemo = document.getElementById('piezoDemo');
    const layers = piezoDemo.querySelectorAll('.piezo-layer');
    const pulse = piezoDemo.querySelector('.energy-pulse');
    
    let isAnimating = false;
    
    function activatePiezo() {
        if (isAnimating) return;
        isAnimating = true;
        
        // Comprimir capas
        layers.forEach((layer, index) => {
            setTimeout(() => {
                layer.style.transform = 'scaleY(0.7)';
                layer.style.borderColor = 'var(--primary)';
                layer.style.boxShadow = '0 0 30px var(--primary)';
            }, index * 100);
        });
        
        // Activar pulso de energía
        setTimeout(() => {
            pulse.style.opacity = '1';
            pulse.style.animation = 'energyPulse 1s ease-out';
        }, 300);
        
        // Restaurar estado
        setTimeout(() => {
            layers.forEach(layer => {
                layer.style.transform = 'scaleY(1)';
                layer.style.borderColor = 'rgba(0, 240, 255, 0.3)';
                layer.style.boxShadow = 'none';
            });
            pulse.style.opacity = '0';
            pulse.style.animation = 'none';
            isAnimating = false;
        }, 1500);
    }
    
    // Activar automáticamente cada 3 segundos
    setInterval(activatePiezo, 3000);
    
    // Activar al hacer click
    piezoDemo.addEventListener('click', activatePiezo);
}

// ================================
// CONTADORES ANIMADOS
// ================================
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    let hasAnimated = false;
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                animateCounters();
            }
        });
    }, observerOptions);
    
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        observer.observe(statsSection);
    }
    
    function animateCounters() {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };
            
            updateCounter();
        });
    }
}

// ================================
// TARJETAS DE PRODUCTOS
// ================================
function initProductCards() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const tile = card.querySelector('.product-tile');
        
        card.addEventListener('mouseenter', () => {
            tile.style.transform = 'translateY(-20px) rotateX(10deg)';
        });
        
        card.addEventListener('mouseleave', () => {
            tile.style.transform = 'translateY(0) rotateX(0)';
        });
        
        // Animación de pulso en la baldosa
        setInterval(() => {
            tile.style.animation = 'none';
            setTimeout(() => {
                tile.style.animation = 'tileFloat 3s ease-in-out infinite';
            }, 10);
        }, 3000);
    });
    
    // Botones de productos
    const productButtons = document.querySelectorAll('.btn-product');
    productButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Efecto de ondas
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            button.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
            
            // Scroll a formulario de contacto
            document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// ================================
// FORMULARIO DE CONTACTO - WHATSAPP
// ================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Obtener valores del formulario
        const nombre = form.querySelector('[name="nombre"]').value;
        const email = form.querySelector('[name="email"]').value;
        const telefono = form.querySelector('[name="telefono"]').value;
        const tipoProyecto = form.querySelector('[name="tipoProyecto"]').value;
        const mensaje = form.querySelector('[name="mensaje"]').value;
        
        // Crear mensaje para WhatsApp
        let mensajeWhatsApp = `🌟 *Nueva Consulta - AuraStep* 🌟\n\n`;
        mensajeWhatsApp += `👤 *Nombre:* ${nombre}\n`;
        mensajeWhatsApp += `📧 *Email:* ${email}\n`;
        
        if (telefono) {
            mensajeWhatsApp += `📱 *Teléfono:* ${telefono}\n`;
        }
        
        mensajeWhatsApp += `🏢 *Tipo de Proyecto:* ${tipoProyecto}\n\n`;
        mensajeWhatsApp += `💬 *Mensaje:*\n${mensaje}`;
        
        // Codificar el mensaje para URL
        const mensajeCodificado = encodeURIComponent(mensajeWhatsApp);
        
        // Número de WhatsApp (formato internacional sin +, espacios ni guiones)
        const numeroWhatsApp = '527121749236';
        
        // Crear URL de WhatsApp
        const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensajeCodificado}`;
        
        // Animación de envío
        const submitButton = form.querySelector('.btn-primary');
        const originalText = submitButton.innerHTML;
        
        submitButton.innerHTML = '<span>Abriendo WhatsApp...</span>';
        submitButton.disabled = true;
        submitButton.style.opacity = '0.6';
        
        // Abrir WhatsApp después de un breve delay
        setTimeout(() => {
            window.open(urlWhatsApp, '_blank');
            
            // Mostrar mensaje de éxito
            showNotification('¡Redirigiendo a WhatsApp! 📱', 'success');
            
            // Limpiar formulario
            form.reset();
            
            // Restaurar botón después de 2 segundos
            setTimeout(() => {
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
                submitButton.style.opacity = '1';
            }, 2000);
        }, 1000);
    });
    
    // Validación en tiempo real
    const inputs = form.querySelectorAll('.form-input');
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            if (input.value.trim() !== '') {
                input.style.borderColor = 'var(--primary)';
            }
        });
        
        input.addEventListener('focus', () => {
            input.style.borderColor = 'var(--primary)';
        });
    });
}

// ================================
// NOTIFICACIONES
// ================================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${type === 'success' ? '✓' : 'ℹ'}</span>
            <span class="notification-message">${message}</span>
        </div>
    `;
    
    // Estilos inline
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #00ff88 0%, #00cc66 100%)' : 'var(--gradient-1)'};
        color: var(--dark);
        padding: 20px 30px;
        border-radius: 15px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideInRight 0.5s ease;
        font-weight: 600;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 4000);
}

// ================================
// ANIMACIONES AL HACER SCROLL
// ================================
function initAnimationsOnScroll() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Animar elementos hijos con delay
                const children = entry.target.querySelectorAll('.info-card, .product-card, .benefit-card');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0)';
                    }, index * 100);
                });
            }
        });
    }, observerOptions);
    
    // Observar secciones
    const sections = document.querySelectorAll('.technology, .products, .benefits, .contact');
    sections.forEach(section => {
        observer.observe(section);
        
        // Estado inicial para animación
        const cards = section.querySelectorAll('.info-card, .product-card, .benefit-card');
        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.6s ease';
        });
    });
}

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
        gap: 15px;
    }
    
    .notification-icon {
        font-size: 24px;
        font-weight: bold;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        width: 20px;
        height: 20px;
        animation: rippleEffect 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes rippleEffect {
        from {
            width: 0;
            height: 0;
            opacity: 1;
        }
        to {
            width: 200px;
            height: 200px;
            opacity: 0;
        }
    }
    
    .animate-in {
        animation: fadeInSection 0.8s ease-out;
    }
    
    @keyframes fadeInSection {
        from {
            opacity: 0;
            transform: translateY(50px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// ================================
// EFECTOS DE PARALLAX
// ================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // Efecto parallax en hero
    const hero = document.querySelector('.hero');
    if (hero) {
        const heroContent = hero.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroContent.style.opacity = 1 - (scrolled * 0.0015);
        }
    }
    
    // Efecto en partículas
    const particles = document.querySelectorAll('.particle');
    particles.forEach((particle, index) => {
        const speed = 0.1 + (index % 5) * 0.05;
        particle.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ================================
// EASTER EGG: Secuencia de teclas
// ================================
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateEasterEgg();
        konamiCode = [];
    }
});

function activateEasterEgg() {
    // Efecto especial
    document.body.style.animation = 'rainbow 2s linear infinite';
    
    showNotification('🎉 ¡Easter Egg Activado! Modo Energía Máxima', 'success');
    
    // Activar todas las baldosas del grid
    const tiles = document.querySelectorAll('.step-tile');
    tiles.forEach((tile, index) => {
        setTimeout(() => {
            tile.classList.add('active');
            setTimeout(() => tile.classList.remove('active'), 600);
        }, index * 50);
    });
    
    setTimeout(() => {
        document.body.style.animation = '';
    }, 2000);
}

const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(rainbowStyle);

// ================================
// PERFORMANCE: Reducir animaciones en dispositivos lentos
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

console.log('%c⚡ AuraStep - Powered by Innovation', 'color: #00f0ff; font-size: 20px; font-weight: bold;');
console.log('%cEnergía en cada paso 👟💡', 'color: #ff00ff; font-size: 16px;');