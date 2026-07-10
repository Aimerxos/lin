// 详细页面交互脚本

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 初始化滚动动画
    initScrollAnimations();
    // 初始化技能条动画
    initSkillBars();
    // 初始化卡片点击效果
    initCardInteractions();
    // 初始化平滑滚动
    initSmoothScroll();
    // 添加鼠标移动效果
    initMouseEffects();
});

// 滚动动画观察器
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const animationType = element.dataset.aos;

                if (animationType) {
                    applyAnimation(element, animationType);
                } else {
                    element.classList.add('visible');
                }

                observer.unobserve(element);
            }
        });
    }, observerOptions);

    // 观察所有有动画属性的元素
    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });

    // 观察所有章节
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

// 应用动画效果
function applyAnimation(element, type) {
    element.style.animation = `${type} 0.8s ease-out forwards`;
    element.style.opacity = '1';
}

// 技能条动画
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.dataset.width;
                bar.style.width = width;

                // 添加闪烁效果
                setTimeout(() => {
                    bar.style.boxShadow = '0 0 20px rgba(102, 126, 234, 0.5)';
                }, 800);

                observer.unobserve(bar);
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => {
        observer.observe(bar);
    });
}

// 卡片交互效果
function initCardInteractions() {
    // 信息卡片点击效果
    const infoCards = document.querySelectorAll('.info-card');
    infoCards.forEach(card => {
        card.addEventListener('click', function() {
            // 创建涟漪效果
            createRippleEffect(this);

            // 获取并显示信息
            const label = this.querySelector('.info-label').textContent;
            const value = this.querySelector('.info-value').textContent;

            showToast(`${label}: ${value}`);
        });
    });

    // 技能标签点击效果
    const skillTags = document.querySelectorAll('.course-tag, .tech-tag');
    skillTags.forEach(tag => {
        tag.addEventListener('click', function() {
            this.style.transform = 'scale(1.3) rotate(5deg)';
            setTimeout(() => {
                this.style.transform = '';
            }, 300);
        });
    });

    // AI标签交互
    const aiTags = document.querySelectorAll('.ai-tag');
    aiTags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.innerHTML = '✨ ' + this.textContent;
        });
        tag.addEventListener('mouseleave', function() {
            this.innerHTML = this.textContent.replace('✨ ', '');
        });
    });
}

// 创建涟漪效果
function createRippleEffect(element) {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');

    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (event.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (event.clientY - rect.top - size / 2) + 'px';

    element.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 1000);
}

// 显示提示信息
function showToast(message) {
    const toast = document.createElement('div');
    toast.classList.add('toast');
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 15px 30px;
        border-radius: 30px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
        z-index: 1000;
        animation: toastIn 0.5s ease-out;
        font-size: 14px;
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'toastOut 0.5s ease-out';
        setTimeout(() => toast.remove(), 500);
    }, 2000);
}

// 添加 toast 动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes toastIn {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }

    @keyframes toastOut {
        from {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        to {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
    }

    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(102, 126, 234, 0.3);
        transform: scale(0);
        animation: rippleEffect 1s ease-out;
        pointer-events: none;
    }

    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// 平滑滚动
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// 鼠标移动效果
function initMouseEffects() {
    const cards = document.querySelectorAll('.project-card, .contact-card, .info-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
}

// 添加键盘导航支持
document.addEventListener('keydown', function(e) {
    // 按Esc键关闭提示
    if (e.key === 'Escape') {
        const toast = document.querySelector('.toast');
        if (toast) {
            toast.remove();
        }
    }

    // 按Space键切换主题
    if (e.key === ' ' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        document.body.classList.toggle('dark');
    }
});

// 添加触摸支持
document.addEventListener('touchstart', function() {
    document.body.classList.add('touch-device');
}, { once: true });

// 懒加载图片
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => {
        imageObserver.observe(img);
    });
}

// 页面可见性变化处理
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // 页面隐藏时暂停动画
        document.body.classList.add('page-hidden');
    } else {
        // 页面可见时恢复动画
        document.body.classList.remove('page-hidden');
    }
});

// 添加加载动画
window.addEventListener('load', function() {
    document.body.style.opacity = '1';
});

// 初始隐藏页面，加载时淡入
document.body.style.transition = 'opacity 0.5s ease';
document.body.style.opacity = '0';

console.log('详细页面加载完成！');