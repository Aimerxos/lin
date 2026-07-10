// 主页面交互脚本

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 初始化所有交互功能
    initButtonClicks();
    initScrollAnimations();
    initSkillBars();
    initSmoothScroll();
    initKeyboardShortcuts();
    initMouseEffects();
    showToast('👋 欢迎访问林博文的个人主页！');
});

// 按钮点击事件
function initButtonClicks() {
    // 点击认识我按钮
    const helloBtn = document.getElementById('helloBtn');
    const msg = document.getElementById('message');

    const messages = [
        "你好，很高兴认识你！欢迎浏览我的个人网站！",
        "🚀 我是一名热爱编程的开发工程师",
        "💡 让我们一起探索技术的世界",
        "🎯 专注于全栈开发和AI应用",
        "✨ 感谢你的访问，期待交流！"
    ];

    let messageIndex = 0;

    helloBtn.onclick = function() {
        // 添加点击动画
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);

        // 显示消息
        msg.textContent = messages[messageIndex];
        msg.classList.add('show');

        // 切换到下一条消息
        messageIndex = (messageIndex + 1) % messages.length;

        // 3秒后隐藏消息
        setTimeout(() => {
            msg.classList.remove('show');
        }, 3000);
    };

    // 切换主题按钮
    const colorBtn = document.getElementById('changeColor');
    colorBtn.onclick = function() {
        document.body.classList.toggle('dark');
        const isDark = document.body.classList.contains('dark');
        showToast(isDark ? '🌙 已切换到暗色主题' : '☀️ 已切换到亮色主题');
    };

    // 查看详情按钮
    const detailBtn = document.getElementById('detailBtn');
    detailBtn.onclick = function() {
        // 添加过渡效果
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.3s ease';

        setTimeout(() => {
            window.location.href = '个人详细内容.html';
        }, 300);
    };
}

// 头像交互
const avatar = document.getElementById('avatar');
avatar.onclick = function() {
    if (this.style.transform === 'scale(1.3) rotate(360deg)') {
        this.style.transform = 'scale(1) rotate(0deg)';
    } else {
        this.style.transform = 'scale(1.3) rotate(360deg)';
    }
    this.style.transition = 'all 0.6s ease';
    showToast('📸 想了解更多关于我的信息吗？');
};

// 名字点击变色
const name = document.getElementById('name');
const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#43e97b', '#38f9d7'];
let colorIndex = 0;

name.onclick = function() {
    this.style.color = colors[colorIndex];
    colorIndex = (colorIndex + 1) % colors.length;
    showToast('🎨 颜色已改变！');
};

// 标签点击效果
const tags = document.querySelectorAll('.tag');
tags.forEach(tag => {
    tag.onclick = function() {
        this.style.transform = 'scale(1.2) rotate(5deg)';
        setTimeout(() => {
            this.style.transform = '';
        }, 300);

        const tagText = this.textContent;
        showToast(`🏷️ ${tagText} 是我的优势之一！`);
    };
});

// 滚动动画
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 观察所有section
    document.querySelectorAll('.section').forEach(section => {
        observer.observe(section);
    });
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
                observer.unobserve(bar);
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => {
        observer.observe(bar);
    });
}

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

// 键盘快捷键
function initKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // 按T键切换主题
        if (e.key === 't' || e.key === 'T') {
            document.body.classList.toggle('dark');
            const isDark = document.body.classList.contains('dark');
            showToast(isDark ? '🌙 已切换到暗色主题' : '☀️ 已切换到亮色主题');
        }

        // 按D键跳转到详情页
        if (e.key === 'd' || e.key === 'D') {
            document.body.style.opacity = '0';
            document.body.style.transition = 'opacity 0.3s ease';
            setTimeout(() => {
                window.location.href = '个人详细内容.html';
            }, 300);
        }

        // 按H键显示欢迎信息
        if (e.key === 'h' || e.key === 'H') {
            const helloBtn = document.getElementById('helloBtn');
            helloBtn.click();
        }

        // 按Esc键关闭所有提示
        if (e.key === 'Escape') {
            const toasts = document.querySelectorAll('.toast');
            toasts.forEach(toast => toast.remove());
        }
    });
}

// 鼠标移动效果
function initMouseEffects() {
    const container = document.querySelector('.container');

    if (container) {
        container.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 30;
            const rotateY = (centerX - x) / 30;

            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        container.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        });
    }
}

// Toast提示函数
function showToast(message) {
    // 移除现有的toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    const toast = document.createElement('div');
    toast.classList.add('toast');
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'toastOut 0.5s ease-out';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 500);
    }, 2500);
}

// 页面加载动画
window.addEventListener('load', function() {
    document.body.style.opacity = '1';
});

// 初始隐藏页面，加载时淡入
document.body.style.transition = 'opacity 0.5s ease';
document.body.style.opacity = '0';

// 页面可见性变化处理
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        document.body.classList.add('page-hidden');
    } else {
        document.body.classList.remove('page-hidden');
        showToast('👋 欢迎回来！');
    }
});

// 添加触摸支持
document.addEventListener('touchstart', function() {
    document.body.classList.add('touch-device');
}, { once: true });

// 右键菜单自定义（可选）
document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    showToast('💡 快捷键提示: T-切换主题, D-查看详情, H-欢迎信息');
});

// 控制台欢迎信息
console.log('%c👋 欢迎来到林博文的个人主页！', 'font-size: 20px; font-weight: bold; color: #667eea;');
console.log('%c🚀 我是一名全栈开发工程师，专注于Go、Python、Vue等技术。', 'font-size: 14px; color: #764ba2;');
console.log('%c💡 按F12打开开发者工具查看更多信息', 'font-size: 12px; color: #999;');

console.log(`
╔════════════════════════════════════════════════╗
║  _____  _ _ _                                  ║
║ |  __ \\(_) | |                                 ║
║ | |  | |_| | | ___   ___                       ║
║ | |__| | | | |/ _ \\ / _ \\                      ║
║ |  __/| | | | (_) | (_) |                     ║
║ |_|   |_|_|_|\\___/ \\___/                      ║
║                                                ║
║  全栈开发工程师 | AI工程师                      ║
║  Go | Python | Vue | Django                   ║
╚════════════════════════════════════════════════╝
`);