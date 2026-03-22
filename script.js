// script.js
document.addEventListener('DOMContentLoaded', () => {
    console.log('Сайт общежития загружен и готов к использованию!');

    // Плавный скролл для всех внутренних ссылок (если есть якоря)
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Эффект параллакса для hero-section (легкое движение)
    const hero = document.querySelector('.hero-section');
    if (hero) {
        window.addEventListener('scroll', () => {
            let offset = window.scrollY;
            hero.style.backgroundPositionY = offset * 0.3 + 'px';
        });
    }

    // Анимация появления карточек при скролле (простой вариант)
    const cards = document.querySelectorAll('.card, .gallery-item, .testimonial-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Обработка формы подписки в футере
    const subscribeForms = document.querySelectorAll('.subscribe-form');
    subscribeForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = form.querySelector('.subscribe-input');
            const email = input.value;
            
            if (email && email.includes('@')) {
                // Показываем красивое уведомление
                showNotification('Спасибо за подписку! 🚀', 'success');
                input.value = '';
            } else {
                showNotification('Пожалуйста, введи корректный email 📧', 'error');
            }
        });
    });

    // Функция показа уведомлений
    function showNotification(message, type) {
        // Создаем элемент уведомления
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // Стилизуем
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: ${type === 'success' ? 'linear-gradient(45deg, #00b09b, #96c93d)' : 'linear-gradient(45deg, #ff416c, #ff4b2b)'};
            color: white;
            padding: 1rem 2rem;
            border-radius: 50px;
            font-weight: 600;
            box-shadow: 0 5px 30px rgba(0,0,0,0.3);
            z-index: 1000;
            animation: slideIn 0.3s ease;
            border: 2px solid white;
        `;

        document.body.appendChild(notification);
        
        // Анимация появления
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // Добавляем стили для анимаций уведомлений
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Функция подсветки активной страницы в меню
    function setActiveNavLink() {
        let currentPage = window.location.pathname.split('/').pop();
        
        if (currentPage === '' || currentPage === '/') {
            currentPage = 'index.html';
        }
        
        const navLinks = document.querySelectorAll('.main-nav a');
        
        navLinks.forEach(link => {
            const linkHref = link.getAttribute('href');
            link.classList.remove('active');
            
            if (linkHref === currentPage) {
                link.classList.add('active');
            }
        });
    }
    
    setActiveNavLink();
});