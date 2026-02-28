document.addEventListener('DOMContentLoaded', () => {

    /* --- Custom Cursor --- */
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');
    const hoverElements = document.querySelectorAll('a, button, input, select, textarea, .hover-scale, .service-card, .t-card');

    document.addEventListener('mousemove', (e) => {
        cursorDot.style.left = e.clientX + 'px';
        cursorDot.style.top = e.clientY + 'px';
        
        // Add a slight delay for the ring
        setTimeout(() => {
            cursorRing.style.left = e.clientX + 'px';
            cursorRing.style.top = e.clientY + 'px';
        }, 50);
    });

    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('cursor-hover');
        });
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('cursor-hover');
        });
    });

    // Make sure cursor stays visible when moving off window
    document.addEventListener('mouseout', () => {
        cursorDot.style.opacity = 0;
        cursorRing.style.opacity = 0;
    });
    document.addEventListener('mouseover', () => {
        cursorDot.style.opacity = 1;
        cursorRing.style.opacity = 1;
    });


    /* --- Intersection Observer for Scroll Animations --- */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                
                // Triger number counter if it's a feature strip
                if (entry.target.classList.contains('feature-strip')) {
                    const counter = entry.target.querySelector('.strip-number');
                    if (counter && !counter.classList.contains('counted')) {
                        countUp(counter);
                        counter.classList.add('counted');
                    }
                }
                
                // Optional: stop observing once lit depending on preference
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-up, .fade-in-slow');
    fadeElements.forEach(el => observer.observe(el));


    /* --- Number Counter Animation --- */
    function countUp(element) {
        const target = parseInt(element.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const step = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                element.innerText = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.innerText = target;
            }
        };

        updateCounter();
    }


    /* --- Canvas Particles Animation (Hero Section) --- */
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let width, height;

        function resizeCanvas() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height + height; // start below screen
                this.size = Math.random() * 3 + 1; // 1 to 4 px
                this.speedY = Math.random() * 1.5 + 0.5; // Upward speed
                this.speedX = (Math.random() - 0.5) * 0.5; // Slight horizontal drift
                this.opacity = Math.random() * 0.5 + 0.1;
                this.color = `rgba(201, 169, 110, ${this.opacity})`; // Primary gold
            }

            update() {
                this.y -= this.speedY;
                this.x += this.speedX;

                // Reset particle to bottom if it goes off top
                if (this.y < -10) {
                    this.y = height + 10;
                    this.x = Math.random() * width;
                }
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
            }
        }

        // Initialize particles
        const particleCount = 70;
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
            // Randomize initial Y position so they aren't all at the bottom initially
            particles[i].y = Math.random() * height;
        }

        function animateParticles() {
            ctx.clearRect(0, 0, width, height);

            particles.forEach(p => {
                p.update();
                p.draw();
            });

            requestAnimationFrame(animateParticles);
        }

        animateParticles();
    }
});
