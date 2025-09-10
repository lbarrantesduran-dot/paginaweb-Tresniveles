document.addEventListener('DOMContentLoaded', () => {

    // --- ANIMACIÓN DE ENTRADA INICIAL ---
    gsap.to(".hero-title, .hero-pretitle", { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.2, stagger: 0.1 });
    gsap.to(".hero-subtitle", { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.4 });
    gsap.to(".cta-button", { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.6 });
    gsap.from(".logo", { opacity: 0, y: -20, duration: 0.8, delay: 0.1 });
    
    // --- LÓGICA DE ANIMACIÓN DE FRASES (CARRUSEL VERTICAL) ---
    const phrases = gsap.utils.toArray(".animated-text-phrase");
    const icons = gsap.utils.toArray(".floating-icon");
    const colors = ['var(--color-logo-blue)', 'var(--color-logo-cyan)'];
    let currentIndex = 0;

    function initializeCarousel() {
        if (phrases.length === 0) return;
        const firstPhrase = phrases[0];
        const firstIcon = icons.find(icon => icon.dataset.phrase.trim() === firstPhrase.dataset.phrase.trim());
        gsap.set(firstPhrase, { top: "50%", y: "-50%", opacity: 1, color: colors[0] });
        if (firstIcon) {
            firstPhrase.prepend(firstIcon); 
            gsap.set(firstIcon, { opacity: 1, x: 0, display: 'inline-block' }); 
        }
    }
    
    function runCarousel() {
        if (phrases.length < 2) return;
        const currentPhrase = phrases[currentIndex];
        const nextIndex = (currentIndex + 1) % phrases.length;
        const nextPhrase = phrases[nextIndex];
        const nextIcon = icons.find(icon => icon.dataset.phrase.trim() === nextPhrase.dataset.phrase.trim());

        if (nextIcon) {
            nextPhrase.prepend(nextIcon);
        }

        const tl = gsap.timeline({
            onComplete: () => {
                gsap.set(currentPhrase, { top: "150%", opacity: 0 });
                currentIndex = nextIndex;
            }
        });
        
        tl.to(currentPhrase, { 
            top: "-50%",
            opacity: 0, 
            duration: 0.7, 
            ease: "power2.inOut" 
        });

        tl.to(nextPhrase, {
            top: "50%",
            opacity: 1,
            duration: 0.7,
            ease: "power2.inOut",
            onStart: () => {
                gsap.set(nextPhrase, { color: colors[nextIndex % colors.length] });
                if (nextIcon) {
                    gsap.fromTo(nextIcon, 
                        { opacity: 0, x: -20, display: 'inline-block' }, 
                        { opacity: 1, x: 0, duration: 0.5 }
                    );
                }
            }
        }, "<0.1");
    }
    
    // --- PREPARACIÓN Y EJECUCIÓN DEL CARRUSEL DE FRASES ---
    gsap.set(icons, { opacity: 0 });
    gsap.set(phrases, { top: "150%", y: "-50%", opacity: 0 });
    initializeCarousel();
    
    gsap.delayedCall(2.5, () => {
        runCarousel();
        setInterval(runCarousel, 3200);
    });
    
    // --- ANIMACIÓN DE ELEMENTOS FLOTANTES DE FONDO ---
    const floatingElements = gsap.utils.toArray(".floating-element");
    floatingElements.forEach(element => {
        gsap.to(element, {
            x: () => gsap.utils.random(-150, 150),
            y: () => gsap.utils.random(-150, 150),
            rotation: () => gsap.utils.random(-90, 90),
            duration: () => gsap.utils.random(3, 6),
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true
        });
    });

    // ==========================================================
    //  LÓGICA PARA EL MENÚ DE HAMBURGUESA
    // ==========================================================
    const hamburger = document.querySelector('.hamburger-menu');
    const mobileMenu = document.querySelector('.mobile-nav-links');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
        });
    });

    // ==========================================================
    //  INICIALIZACIÓN DEL CARRUSEL DE PROYECTOS (SWIPER)
    // ==========================================================
    const swiper = new Swiper('.portfolio-carousel', {
        // --- NUEVOS AJUSTES DE EFECTO ---
        effect: 'coverflow', // Activa el efecto coverflow
        centeredSlides: true, // Centra el slide activo

        // Opciones principales del carrusel
        loop: true,
        spaceBetween: 30,
        slidesPerView: 3, // Asegura que se vean 3 a la vez

        // Autoplay para que se mueva automáticamente
        autoplay: {
            delay: 3500,
            disableOnInteraction: false,
        },

        // Configuración del efecto Coverflow
        coverflowEffect: {
            rotate: 40,       // Rotación de los slides laterales
            stretch: 0,
            depth: 100,       // Profundidad (efecto 3D)
            modifier: 1,
            slideShadows: false, // Desactiva las sombras de los slides
        },

        // Configuración responsive (se mantiene igual)
        breakpoints: {
            0: {
                slidesPerView: 1,
            },
            640: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
        },
    });
});