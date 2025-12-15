// ========================================
// EasyTransitions - Librería de transiciones
// ========================================
class EasyTransitions {
  constructor() {
    this.defaults = {
      duration: 300,
      easing: 'ease',
      delay: 0
    };
  }

  fadeIn(el, options = {}) {
    const opts = { ...this.defaults, ...options };
    const element = this.getElement(el);
    
    element.style.opacity = '0';
    element.style.display = element.dataset.display || 'block';
    element.style.transition = `opacity ${opts.duration}ms ${opts.easing} ${opts.delay}ms`;
    
    setTimeout(() => {
      element.style.opacity = '1';
    }, 10);
    
    return this.createPromise(element, opts.duration + opts.delay);
  }

  fadeOut(el, options = {}) {
    const opts = { ...this.defaults, ...options };
    const element = this.getElement(el);
    
    element.style.transition = `opacity ${opts.duration}ms ${opts.easing} ${opts.delay}ms`;
    element.style.opacity = '0';
    
    return this.createPromise(element, opts.duration + opts.delay);
  }

  slideDown(el, options = {}) {
    const opts = { ...this.defaults, ...options };
    const element = this.getElement(el);
    
    element.style.display = element.dataset.display || 'block';
    const height = element.scrollHeight;
    
    element.style.height = '0';
    element.style.overflow = 'hidden';
    element.style.transition = `height ${opts.duration}ms ${opts.easing} ${opts.delay}ms`;
    
    setTimeout(() => {
      element.style.height = height + 'px';
    }, 10);
    
    return this.createPromise(element, opts.duration + opts.delay).then(() => {
      element.style.height = '';
      element.style.overflow = '';
    });
  }

  slideUp(el, options = {}) {
    const opts = { ...this.defaults, ...options };
    const element = this.getElement(el);
    
    const height = element.scrollHeight;
    
    element.style.height = height + 'px';
    element.style.overflow = 'hidden';
    element.style.transition = `height ${opts.duration}ms ${opts.easing} ${opts.delay}ms`;
    
    setTimeout(() => {
      element.style.height = '0';
    }, 10);
    
    return this.createPromise(element, opts.duration + opts.delay);
  }

  scale(el, from = 0, to = 1, options = {}) {
    const opts = { ...this.defaults, ...options };
    const element = this.getElement(el);
    
    element.style.transform = `scale(${from})`;
    element.style.transition = `transform ${opts.duration}ms ${opts.easing} ${opts.delay}ms`;
    
    setTimeout(() => {
      element.style.transform = `scale(${to})`;
    }, 10);
    
    return this.createPromise(element, opts.duration + opts.delay);
  }

  getElement(el) {
    return typeof el === 'string' ? document.querySelector(el) : el;
  }

  createPromise(element, duration) {
    return new Promise(resolve => {
      setTimeout(() => resolve(element), duration);
    });
  }
}

// Crear instancia global de transiciones
const transition = new EasyTransitions();

// ========================================
// CÓDIGO PRINCIPAL DE LA PÁGINA
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('La página de FNAF cargó correctamente');

    // ====== SELECCIONAR ELEMENTOS ======
    const header = document.querySelector('#header');
    const navBar = document.querySelector('.navBar');
    const flexContainer = document.querySelector('.flex-container');
    const divs = document.querySelectorAll('.flex-container > div');
    const footer = document.querySelector('footer');
    const enlaces = document.querySelectorAll('.navBar a');

    // ====== ANIMACIONES DE ENTRADA AL CARGAR ======
    
    // Animar header al cargar
    transition.fadeIn(header, { duration: 800, delay: 100 });
    
    // Animar navbar con deslizamiento
    transition.slideDown(navBar, { duration: 600, delay: 300 });

    // Animar cada div del contenido con delay escalonado
    divs.forEach((div, index) => {
        div.style.opacity = '0';
        transition.fadeIn(div, { 
            duration: 600, 
            delay: 500 + (index * 200) 
        });
    });

    // ====== EVENTOS DEL HEADER ======
    
    header.addEventListener('mouseenter', function() {
        console.log('Mouse sobre el header');
        transition.scale(this, 1, 1.05, { duration: 300 });
    });

    header.addEventListener('mouseleave', function() {
        console.log('Mouse fuera del header');
        transition.scale(this, 1.05, 1, { duration: 300 });
    });

    header.addEventListener('click', function() {
        console.log('Click en el header');
        alert('🐻 ¡Bienvenido a Freddy Fazbear\'s Pizza! 🍕');
    });

    header.addEventListener('dblclick', function() {
        console.log('Doble click en header');
        const h1 = this.querySelector('h1');
        if (h1.textContent === "Five Nights at Freddy's") {
            h1.textContent = "🎮 FNAF 🎮";
        } else {
            h1.textContent = "Five Nights at Freddy's";
        }
    });

    // ====== EVENTOS DE LA NAVBAR ======
    
    enlaces.forEach((enlace, index) => {
        enlace.addEventListener('mouseenter', function() {
            console.log(`Mouse sobre enlace ${index + 1}: ${this.textContent}`);
            this.style.transform = 'translateY(-3px)';
            this.style.transition = 'all 0.3s ease';
        });

        enlace.addEventListener('mouseleave', function() {
            console.log(`Mouse fuera del enlace ${index + 1}`);
            this.style.transform = 'translateY(0)';
        });

        enlace.addEventListener('click', function(e) {
            console.log(`Click en: ${this.textContent}`);
            
            // Descomentar estas líneas si quieres prevenir la navegación
            // e.preventDefault();
            // alert(`Navegando a: ${this.textContent}`);
        });

        enlace.addEventListener('focus', function() {
            console.log(`Focus en enlace: ${this.textContent}`);
            this.style.outline = '2px solid #ff6b6b';
        });

        enlace.addEventListener('blur', function() {
            console.log(`Blur en enlace: ${this.textContent}`);
            this.style.outline = '';
        });
    });

    // ====== EVENTOS DE LOS DIVS DE CONTENIDO ======
    
    divs.forEach((div, index) => {
        const titulo = div.querySelector('h2');
        const parrafo = div.querySelector('p');

        // Evento doble click en el título para colapsar/expandir
        titulo.addEventListener('dblclick', function() {
            console.log(`Doble click en título ${index + 1}`);
            
            if (parrafo.style.height === '0px') {
                transition.slideDown(parrafo, { duration: 500 });
            } else {
                transition.slideUp(parrafo, { duration: 500 });
            }
        });

        // Hover en el título
        titulo.addEventListener('mouseenter', function() {
            console.log(`Mouse sobre título ${index + 1}`);
            this.style.color = '#ff9999';
            this.style.transition = 'color 0.3s ease';
        });

        titulo.addEventListener('mouseleave', function() {
            console.log(`Mouse fuera del título ${index + 1}`);
            this.style.color = '';
        });

        // Hover en el div completo
        div.addEventListener('mouseenter', function() {
            console.log(`Mouse sobre div ${index + 1}`);
            this.style.cursor = 'pointer';
            this.style.transform = 'translateY(-5px)';
            this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
            this.style.boxShadow = '0 10px 20px rgba(0,0,0,0.3)';
        });

        div.addEventListener('mouseleave', function() {
            console.log(`Mouse fuera del div ${index + 1}`);
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '';
        });

        // Click en el div
        div.addEventListener('click', function() {
            console.log(`Click en div ${index + 1}`);
            
            // Animación de "susto" o rebote
            transition.scale(this, 1, 0.95, { duration: 100 })
                .then(() => transition.scale(this, 0.95, 1, { duration: 100 }));
        });

        // Focus y blur en párrafos
        parrafo.addEventListener('focus', function() {
            console.log(`Focus en párrafo ${index + 1}`);
            this.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
            this.style.transition = 'background-color 0.3s ease';
        });

        parrafo.addEventListener('blur', function() {
            console.log(`Blur en párrafo ${index + 1}`);
            this.style.backgroundColor = '';
        });
    });

    // ====== EVENTOS DEL FOOTER ======
    
    footer.addEventListener('mouseenter', function() {
        console.log('Mouse sobre el footer');
        this.style.opacity = '0.8';
        this.style.transition = 'opacity 0.3s ease';
    });

    footer.addEventListener('mouseleave', function() {
        console.log('Mouse fuera del footer');
        this.style.opacity = '1';
    });

    footer.addEventListener('click', function() {
        console.log('Click en el footer');
        
        const texto = this.querySelector('p');
        if (texto.textContent === 'EL pescado es sabroso') {
            texto.textContent = '🐟 ¡El pescado está delicioso! 🐟';
        } else {
            texto.textContent = 'EL pescado es sabroso';
        }
    });

    footer.addEventListener('dblclick', function() {
        console.log('Doble click en footer');
        transition.fadeOut(this, { duration: 300 })
            .then(() => transition.fadeIn(this, { duration: 300 }));
    });

    // ====== EVENTOS DE TECLADO ======
    
    document.addEventListener('keydown', function(e) {
        console.log(`Tecla presionada: ${e.key}`);
        
        // Presionar 'H' para ocultar/mostrar contenido
        if (e.key === 'h' || e.key === 'H') {
            console.log('Tecla H presionada - Toggle contenido');
            
            if (flexContainer.style.opacity === '0') {
                transition.fadeIn(flexContainer, { duration: 500 });
            } else {
                transition.fadeOut(flexContainer, { duration: 500 });
            }
        }

        // Presionar 'R' para resetear/recargar
        if (e.key === 'r' || e.key === 'R') {
            console.log('Tecla R presionada - Reset animaciones');
            location.reload();
        }

        // Presionar 'F' para toggle del footer
        if (e.key === 'f' || e.key === 'F') {
            console.log('Tecla F presionada - Toggle footer');
            
            if (footer.style.display === 'none') {
                footer.style.display = 'block';
                transition.fadeIn(footer, { duration: 400 });
            } else {
                transition.fadeOut(footer, { duration: 400 })
                    .then(() => footer.style.display = 'none');
            }
        }

        // Presionar 'N' para toggle de navbar
        if (e.key === 'n' || e.key === 'N') {
            console.log('Tecla N presionada - Toggle navbar');
            
            if (navBar.style.height === '0px') {
                transition.slideDown(navBar, { duration: 400 });
            } else {
                transition.slideUp(navBar, { duration: 400 });
            }
        }
    });

    // ====== MENSAJE DE BIENVENIDA EN CONSOLA ======
    
    setTimeout(() => {
        console.log('========================================');
        console.log('🎮 Página FNAF lista para interactuar');
        console.log('========================================');
        console.log('💡 Atajos de teclado:');
        console.log('   H - Ocultar/mostrar contenido');
        console.log('   R - Recargar página');
        console.log('   F - Ocultar/mostrar footer');
        console.log('   N - Ocultar/mostrar navbar');
        console.log('========================================');
        console.log('🖱️ Interacciones con mouse:');
        console.log('   - Doble click en títulos para colapsar');
        console.log('   - Click en divs para efecto rebote');
        console.log('   - Hover para efectos visuales');
        console.log('========================================');
    }, 2000);
});
    