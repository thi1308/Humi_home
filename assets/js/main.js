// Dropdown Logic
        function toggleDropdown(id) {
            const dropdowns = ['search-dropdown', 'cart-dropdown', 'user-dropdown'];
            dropdowns.forEach(dropdownId => {
                const el = document.getElementById(dropdownId);
                if (dropdownId === id) {
                    el.classList.toggle('hidden');
                } else {
                    el.classList.add('hidden');
                }
            });
        }

        function toggleMobileMenu() {
            const menu = document.getElementById('mobile-menu');
            if (menu.classList.contains('hidden')) {
                menu.classList.remove('hidden');
                menu.classList.add('flex');
            } else {
                menu.classList.add('hidden');
                menu.classList.remove('flex');
            }
        }

        // Close dropdowns when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.relative') && !e.target.closest('nav')) {
                document.getElementById('search-dropdown').classList.add('hidden');
                document.getElementById('cart-dropdown').classList.add('hidden');
                document.getElementById('user-dropdown').classList.add('hidden');

                const mobileMenu = document.getElementById('mobile-menu');
                if (mobileMenu) {
                    mobileMenu.classList.add('hidden');
                    mobileMenu.classList.remove('flex');
                }
            }
        });

        // Slider Logic
        document.addEventListener('DOMContentLoaded', () => {
            const slides = document.querySelectorAll('.hero-slide');
            const dots = document.querySelectorAll('.slider-dot');
            const prevBtn = document.getElementById('prev-slide');
            const nextBtn = document.getElementById('next-slide');
            let currentSlide = 0;
            const slideCount = slides.length;
            let slideInterval;

            if (slideCount === 0) return;

            function goToSlide(n) {
                slides[currentSlide].classList.remove('opacity-100', 'z-10');
                slides[currentSlide].classList.add('opacity-0', 'z-0');
                dots[currentSlide].classList.remove('bg-on-primary');
                dots[currentSlide].classList.add('bg-on-primary/30');

                currentSlide = (n + slideCount) % slideCount;

                slides[currentSlide].classList.remove('opacity-0', 'z-0');
                slides[currentSlide].classList.add('opacity-100', 'z-10');
                dots[currentSlide].classList.remove('bg-on-primary/30');
                dots[currentSlide].classList.add('bg-on-primary');
            }

            function nextSlide() {
                goToSlide(currentSlide + 1);
            }

            function prevSlide() {
                goToSlide(currentSlide - 1);
            }

            // Events
            if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetInterval(); });
            if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetInterval(); });

            dots.forEach((dot, index) => {
                dot.addEventListener('click', () => {
                    goToSlide(index);
                    resetInterval();
                });
            });

            function startInterval() {
                slideInterval = setInterval(nextSlide, 5000);
            }

            function resetInterval() {
                clearInterval(slideInterval);
                startInterval();
            }

            startInterval();
        });

// Tab Logic
function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(el => {
        el.classList.remove('active');
    });
    const selected = document.getElementById(tabId + '-tab');
    if(selected) selected.classList.add('active');

    document.querySelectorAll('.tab-btn').forEach(btn => {
        if(btn.getAttribute('onclick').includes(tabId)) {
            btn.classList.add('text-primary', 'border-b-2', 'border-primary');
            btn.classList.remove('text-on-surface-variant');
        } else {
            btn.classList.remove('text-primary', 'border-b-2', 'border-primary');
            btn.classList.add('text-on-surface-variant');
        }
    });
}
