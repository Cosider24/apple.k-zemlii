document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navRightSection = document.querySelector('.nav-right-section');
    const navLinks = document.querySelector('.nav-links');
    const navLinkItems = document.querySelectorAll('.nav-link');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            navRightSection.classList.toggle('mobile-active');
            navLinks.classList.toggle('mobile-active');
            navLinkItems.forEach(link => link.classList.toggle('mobile-active'));
            document.body.style.overflow = navRightSection.classList.contains('mobile-active') ? 'hidden' : '';
        });
    }
    
    const heroText = document.querySelector('.hero-text');
    const heroDivider = document.querySelector('.divider');
    const heroSection = document.querySelector('#hero');
    const navbar = document.querySelector('.navbar');
    
    function toggleHeroElements() {
        const scrollPosition = window.scrollY || window.pageYOffset;
        const heroHeight = heroSection.offsetHeight;
        
        if (scrollPosition > heroHeight * 0.7) {
            heroText.classList.add('hidden');
            heroDivider.classList.add('hidden');
        } else {
            heroText.classList.remove('hidden');
            heroDivider.classList.remove('hidden');
        }
    }
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                if (mobileMenuBtn && mobileMenuBtn.classList.contains('active')) {
                    mobileMenuBtn.classList.remove('active');
                    if (navRightSection) navRightSection.classList.remove('mobile-active');
                    if (navLinks) navLinks.classList.remove('mobile-active');
                    navLinkItems.forEach(link => link.classList.remove('mobile-active'));
                    document.body.style.overflow = '';
                }
                
                const targetOffset = targetElement.offsetTop - 80;
                
                window.scrollTo({
                    top: targetOffset,
                    behavior: 'smooth'
                });
                
                setTimeout(toggleHeroElements, 600);
            }
        });
    });
    
    function updateNavbar() {
        const scrollPosition = window.scrollY || window.pageYOffset;
        
        if (scrollPosition > 50) {
            navbar.classList.add('scrolled');
            navbar.style.backgroundColor = `rgba(0, 0, 0, 0.7)`;
            navbar.style.backdropFilter = `blur(10px)`;
            navbar.style.webkitBackdropFilter = `blur(10px)`;
        } else {
            navbar.classList.remove('scrolled');
            navbar.style.backgroundColor = 'transparent';
            navbar.style.backdropFilter = 'blur(0px)';
            navbar.style.webkitBackdropFilter = 'blur(0px)';
        }
        
        toggleHeroElements();
    }
    
    window.addEventListener('scroll', updateNavbar);
    updateNavbar();
    
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            item.classList.toggle('active');
        });
    });
    
    const scrollTopBtn = document.querySelector('.scroll-top');
    
    function updateScrollTopButton() {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    }
    
    if (scrollTopBtn) {
        window.addEventListener('scroll', updateScrollTopButton);
        updateScrollTopButton();
        
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    const animateElements = document.querySelectorAll('.section-title, .option-card, .delivery-block, .faq-item');
    
    function checkAnimation() {
        animateElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('animate');
            }
        });
    }
    
    window.addEventListener('scroll', checkAnimation);
    checkAnimation();
    
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
    
    toggleHeroElements();
    
    console.log('%c🍎 Добро пожаловать на "Край Земли"! 🍎', 
        'color: #fff; background: #000; padding: 10px; font-size: 16px; font-weight: bold;');

    const sortModal = document.getElementById('sortModal');
    const rentalModal = document.getElementById('rentalModal');
    const orderModal = document.getElementById('orderModal');
    const modalCloses = document.querySelectorAll('.modal-close');
    
    const optionsBtn = document.querySelector('.options-btn');
    
    const sortRows = document.querySelectorAll('.sort-row');
    const sortSelectBtns = document.querySelectorAll('.sort-select-btn');
    const selectedSortNameEl = document.getElementById('selectedSortName');
    
    const rentalOptions = document.querySelectorAll('.rental-option');
    
    const sortConfirmBtn = document.querySelector('.sort-confirm-btn');
    const rentalConfirmBtn = document.querySelector('.rental-confirm-btn');
    const orderPayBtn = document.querySelector('.order-pay-btn');
    
    let selectedSort = 'МОСКОВСКОЕ ПОЗДНЕЕ';
    let selectedRental = 'bearing';
    let selectedRentalText = 'Плодоносят';
    let orderPrice = 40000;
    
    if (optionsBtn) {
        optionsBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openModal(sortModal);
        });
    }
    
    if (sortConfirmBtn) {
        sortConfirmBtn.addEventListener('click', function() {
            closeModal(sortModal);
            setTimeout(() => {
                openModal(rentalModal);
            }, 300);
        });
    }
    
    if (rentalConfirmBtn) {
        rentalConfirmBtn.addEventListener('click', function() {
            closeModal(rentalModal);
            setTimeout(() => {
                updateOrderSummary();
                openModal(orderModal);
            }, 300);
        });
    }
    
    if (sortSelectBtns.length > 0) {
        sortSelectBtns.forEach((btn, index) => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                
                const row = this.closest('.sort-row');
                const sortName = row.dataset.sort;
                
                sortRows.forEach(row => {
                    row.classList.remove('selected');
                });
                
                sortSelectBtns.forEach(btn => {
                    btn.classList.remove('selected');
                    btn.textContent = 'Выбрать';
                });
                
                row.classList.add('selected');
                this.classList.add('selected');
                this.textContent = 'Выбрано ✓';
                
                selectedSort = sortName;
                if (selectedSortNameEl) {
                    selectedSortNameEl.textContent = selectedSort;
                }
                
                console.log('Выбран сорт:', selectedSort);
            });
        });
        
        if (sortRows.length > 0) {
            sortRows.forEach(row => {
                row.addEventListener('click', function(e) {
                    if (!e.target.classList.contains('sort-select-btn')) {
                        const btn = this.querySelector('.sort-select-btn');
                        if (btn) btn.click();
                    }
                });
            });
        }
        
        if (sortSelectBtns.length > 0) {
            sortSelectBtns[0].click();
        }
    }
    
    if (rentalOptions.length > 0) {
        rentalOptions.forEach(option => {
            option.addEventListener('click', function() {
                rentalOptions.forEach(rentalOption => {
                    rentalOption.classList.remove('selected');
                });
                
                this.classList.add('selected');
                selectedRental = this.dataset.rental;
                
                if (selectedRental === 'bearing') {
                    selectedRentalText = 'Плодоносят';
                    orderPrice = 40000;
                } else {
                    selectedRentalText = 'Будут плодоносить';
                    orderPrice = 30000;
                }
                
                console.log('Выбран вариант аренды:', selectedRental, 'Цена:', orderPrice);
            });
        });
        
        if (rentalOptions.length > 0) {
            rentalOptions[0].classList.add('selected');
        }
    }
    
    function updateOrderSummary() {
        const selectedSortEl = document.getElementById('selectedSort');
        const selectedRentalEl = document.getElementById('selectedRental');
        const orderPriceEl = document.getElementById('orderPrice');
        const finalPriceEl = document.getElementById('finalPrice');
        
        if (selectedSortEl) selectedSortEl.textContent = selectedSort;
        if (selectedRentalEl) selectedRentalEl.textContent = selectedRentalText;
        if (orderPriceEl) orderPriceEl.textContent = formatPrice(orderPrice);
        if (finalPriceEl) finalPriceEl.textContent = formatPrice(orderPrice);
    }
    
    function formatPrice(price) {
        return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' р.';
    }
    
    if (orderPayBtn) {
        orderPayBtn.addEventListener('click', function() {
            const name = document.getElementById('orderName').value;
            const email = document.getElementById('orderEmail').value;
            const phone = document.getElementById('orderPhone').value;
            
            if (!name || !email || !phone) {
                alert('Пожалуйста, заполните все поля');
                return;
            }
            
            console.log('Данные заказа:', {
                sort: selectedSort,
                rental: selectedRental,
                price: orderPrice,
                customer: { name, email, phone }
            });
            
            alert('Заказ успешно оформлен! Мы свяжемся с вами в ближайшее время.');
            
            closeModal(orderModal);
            
            document.getElementById('orderName').value = '';
            document.getElementById('orderEmail').value = '';
            document.getElementById('orderPhone').value = '';
        });
    }
    
    modalCloses.forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            closeModal(modal);
        });
    });
    
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target);
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal.active');
            if (activeModal) {
                closeModal(activeModal);
            }
        }
    });
    
    function openModal(modal) {
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
    
    function closeModal(modal) {
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
    
    updateOrderSummary();
    
    if (sortRows.length > 0) {
        sortRows.forEach(row => {
            const nameCell = row.querySelector('.sort-name');
            const amountCell = row.querySelector('.sort-amount');
            const quantityCell = row.querySelector('.sort-quantity');
            const selectCell = row.querySelector('.sort-select');
            
            if (nameCell) nameCell.setAttribute('data-label', 'Сорт');
            if (amountCell) amountCell.setAttribute('data-label', 'Общее кол-во');
            if (quantityCell) quantityCell.setAttribute('data-label', 'Доступно');
            if (selectCell) selectCell.setAttribute('data-label', 'Выбрать');
        });
    }
});