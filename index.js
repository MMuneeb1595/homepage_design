
        // Slider 
        const slidesData = [
            {
                id: 1,
                tag: "Featured Project",
                title: "AI-Powered Analytics Platform",
                description: "Revolutionizing data visualization with machine learning algorithms and real-time processing capabilities.",
                image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&h=1080&fit=crop",
                cta: "View Project",
                link: "#project-1",
                alt: "Abstract visualization of data analytics with blue neural network patterns"
            },
            {
                id: 2,
                tag: "Web Development",
                title: "E-Commerce Redesign",
                description: "A complete UX overhaul resulting in 40% increase in conversions and 50% faster load times.",
                image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&h=1080&fit=crop",
                cta: "Case Study",
                link: "#project-2",
                alt: "Modern e-commerce website interface displayed on laptop screen"
            },
            {
                id: 3,
                tag: "Mobile App",
                title: "Health & Fitness Tracker",
                description: "Cross-platform application with 100k+ downloads featuring AI workout recommendations.",
                image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=1920&h=1080&fit=crop",
                cta: "Learn More",
                link: "#project-3",
                alt: "Person using fitness tracking app on smartphone during workout"
            },
            {
                id: 4,
                tag: "UI/UX Design",
                title: "Banking Dashboard",
                description: "Simplifying complex financial data into intuitive, accessible interfaces for everyday users.",
                image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&h=1080&fit=crop",
                cta: "See Design",
                link: "#project-4",
                alt: "Clean, modern banking dashboard interface with charts and account overview"
            }
        ];

        class HeroSlider {
            constructor(containerId, data) {
                this.container = document.getElementById(containerId);
                this.data = data;
                this.currentSlide = 0;
                this.slides = [];
                this.dots = [];
                this.isPlaying = true;
                this.progress = 0;
                this.slideInterval = null;
                this.progressInterval = null;
                this.duration = 5000; 
                
                this.init();
            }

            init() {
                this.renderSlides();
                this.renderDots();
                this.setupEventListeners();
                this.startAutoPlay();
                this.updateSlide(0);
            }

            renderSlides() {
                this.container.innerHTML = this.data.map((slide, index) => `
                    <div class="slide" data-index="${index}" role="group" aria-roledescription="slide" aria-label="${index + 1} of ${this.data.length}" aria-hidden="${index !== 0}">
                        <div class="slide-bg" style="background-image: url('${slide.image}')" aria-hidden="true"></div>
                        <div class="slide-overlay" aria-hidden="true"></div>
                        <div class="slide-content">
                            <span class="slide-tag">${slide.tag}</span>
                            <h1 class="slide-title">${slide.title}</h1>
                            <p class="slide-description">${slide.description}</p>
                            <a href="${slide.link}" class="slide-cta" tabindex="${index === 0 ? '0' : '-1'}">
                                ${slide.cta}
                                <span aria-hidden="true">→</span>
                            </a>
                        </div>
                    </div>
                `).join('');
                
                this.slides = this.container.querySelectorAll('.slide');
            }

            renderDots() {
                const dotsContainer = document.querySelector('.slider-dots');
                dotsContainer.innerHTML = this.data.map((_, index) => `
                    <button class="dot ${index === 0 ? 'active' : ''}" 
                            data-index="${index}" 
                            role="tab" 
                            aria-label="Go to slide ${index + 1}" 
                            aria-selected="${index === 0}"
                            tabindex="0">
                    </button>
                `).join('');
                
                this.dots = dotsContainer.querySelectorAll('.dot');
            }

            updateSlide(index) {
                // Remove active states
                this.slides.forEach((slide, i) => {
                    slide.classList.remove('active');
                    slide.setAttribute('aria-hidden', 'true');
                    const cta = slide.querySelector('.slide-cta');
                    if (cta) cta.setAttribute('tabindex', '-1');
                });
                
                this.dots.forEach((dot, i) => {
                    dot.classList.remove('active');
                    dot.setAttribute('aria-selected', 'false');
                });

                // add active state 
                this.currentSlide = index;
                const currentSlideEl = this.slides[index];
                currentSlideEl.classList.add('active');
                currentSlideEl.setAttribute('aria-hidden', 'false');
                const currentCta = currentSlideEl.querySelector('.slide-cta');
                if (currentCta) currentCta.setAttribute('tabindex', '0');
                
                this.dots[index].classList.add('active');
                this.dots[index].setAttribute('aria-selected', 'true');

                // Reset progress
                this.resetProgress();
            }

            nextSlide() {
                const next = (this.currentSlide + 1) % this.data.length;
                this.updateSlide(next);
            }

            prevSlide() {
                const prev = (this.currentSlide - 1 + this.data.length) % this.data.length;
                this.updateSlide(prev);
            }

            goToSlide(index) {
                if (index !== this.currentSlide) {
                    this.updateSlide(index);
                    this.resetAutoPlay();
                }
            }

            startAutoPlay() {
                this.slideInterval = setInterval(() => {
                    if (this.isPlaying) {
                        this.nextSlide();
                    }
                }, this.duration);
                
                this.startProgress();
            }

            stopAutoPlay() {
                clearInterval(this.slideInterval);
                clearInterval(this.progressInterval);
            }

            resetAutoPlay() {
                this.stopAutoPlay();
                this.startAutoPlay();
            }

            startProgress() {
                const progressBar = document.querySelector('.progress-bar');
                this.progress = 0;
                const increment = 100 / (this.duration / 100); 
                
                this.progressInterval = setInterval(() => {
                    if (this.isPlaying) {
                        this.progress += increment;
                        progressBar.style.width = `${Math.min(this.progress, 100)}%`;
                        progressBar.setAttribute('aria-valuenow', Math.min(this.progress, 100));
                    }
                }, 100);
            }

            resetProgress() {
                this.progress = 0;
                document.querySelector('.progress-bar').style.width = '0%';
            }

            setupEventListeners() {
                // Arrow buttons
                document.querySelector('.slider-next').addEventListener('click', () => {
                    this.nextSlide();
                    this.resetAutoPlay();
                });

                document.querySelector('.slider-prev').addEventListener('click', () => {
                    this.prevSlide();
                    this.resetAutoPlay();
                });

                // Dots
                this.dots.forEach((dot, index) => {
                    dot.addEventListener('click', () => this.goToSlide(index));
                    dot.addEventListener('keydown', (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            this.goToSlide(index);
                        }
                    });
                });

                // Keyboard navigation
                document.addEventListener('keydown', (e) => {
                    if (e.key === 'ArrowRight') {
                        this.nextSlide();
                        this.resetAutoPlay();
                    } else if (e.key === 'ArrowLeft') {
                        this.prevSlide();
                        this.resetAutoPlay();
                    }
                });

                // Pause on hover
                const slider = document.querySelector('.hero-slider');
                slider.addEventListener('mouseenter', () => {
                    this.isPlaying = false;
                });

                slider.addEventListener('mouseleave', () => {
                    this.isPlaying = true;
                });

                // Swipe 
                let touchStartX = 0;
                let touchEndX = 0;

                slider.addEventListener('touchstart', (e) => {
                    touchStartX = e.changedTouches[0].screenX;
                }, {passive: true});

                slider.addEventListener('touchend', (e) => {
                    touchEndX = e.changedTouches[0].screenX;
                    this.handleSwipe(touchStartX, touchEndX);
                }, {passive: true});

                // Visibility 
                document.addEventListener('visibilitychange', () => {
                    if (document.hidden) {
                        this.isPlaying = false;
                    } else {
                        this.isPlaying = true;
                    }
                });
            }

            handleSwipe(startX, endX) {
                const threshold = 50;
                const diff = startX - endX;
                
                if (Math.abs(diff) > threshold) {
                    if (diff > 0) {
                        this.nextSlide();
                    } else {
                        this.prevSlide();
                    }
                    this.resetAutoPlay();
                }
            }
        }

        // Initialize slider 
        document.addEventListener('DOMContentLoaded', () => {
            new HeroSlider('slider-container', slidesData);
        });

  document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // Close menu 
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            menuBtn.classList.remove('active');
        });
    });
});