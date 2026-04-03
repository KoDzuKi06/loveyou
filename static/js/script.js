class HeartCard {
    constructor() {
        this.container = document.querySelector('.hearts-container');
        this.messageInput = document.getElementById('messageInput');
        this.heartColorInput = document.getElementById('heartColor');
        this.speedInput = document.getElementById('speed');
        this.quantityInput = document.getElementById('quantity');
        this.playBtn = document.getElementById('playBtn');
        this.stopBtn = document.getElementById('stopBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.heartCountSpan = document.getElementById('heartCount');

        this.isAnimating = false;
        this.heartCount = 0;
        this.activeHearts = [];

        this.init();
    }

    init() {
        this.playBtn.addEventListener('click', () => this.startAnimation());
        this.stopBtn.addEventListener('click', () => this.stopAnimation());
        this.resetBtn.addEventListener('click', () => this.reset());
        this.speedInput.addEventListener('input', (e) => {
            this.updateHeartSpeeds(e.target.value);
        });
    }

    startAnimation() {
        if (this.isAnimating) return;

        this.isAnimating = true;
        this.playBtn.disabled = true;
        this.stopBtn.disabled = false;

        const quantity = parseInt(this.quantityInput.value);
        const speed = parseInt(this.speedInput.value);

        this.animateHearts(quantity, speed);
    }

    stopAnimation() {
        this.isAnimating = false;
        this.playBtn.disabled = false;
        this.stopBtn.disabled = true;
    }

    reset() {
        this.stopAnimation();
        this.container.innerHTML = '';
        this.activeHearts = [];
        this.heartCount = 0;
        this.updateHeartCount();
        this.playBtn.disabled = false;
        this.stopBtn.disabled = true;
    }

    animateHearts(quantity, speed) {
        let created = 0;

        const createHeartInterval = setInterval(() => {
            if (!this.isAnimating || created >= quantity) {
                clearInterval(createHeartInterval);
                return;
            }

            this.createHeart(speed);
            created++;
        }, 100);
    }

    createHeart(speed) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = '❤️';

        const color = this.heartColorInput.value;
        heart.style.color = color;

        const leftPos = Math.random() * 100;
        heart.style.left = leftPos + '%';

        const duration = 3000 / speed;
        heart.style.animationDuration = duration + 'ms';
        heart.style.animationName = this.getRandomAnimation();

        const delay = Math.random() * 500;
        heart.style.animationDelay = delay + 'ms';

        this.container.appendChild(heart);
        this.heartCount++;
        this.updateHeartCount();
        this.activeHearts.push(heart);

        setTimeout(() => {
            heart.remove();
            const index = this.activeHearts.indexOf(heart);
            if (index > -1) {
                this.activeHearts.splice(index, 1);
            }
        }, duration + delay);
    }

    getRandomAnimation() {
        const animations = ['float', 'float-fast', 'float-slow'];
        return animations[Math.floor(Math.random() * animations.length)];
    }

    updateHeartSpeeds(speed) {
        this.activeHearts.forEach(heart => {
            const currentDuration = parseFloat(heart.style.animationDuration);
            const newDuration = currentDuration * (5 / parseInt(speed));
            heart.style.animationDuration = newDuration + 'ms';
        });
    }

    updateHeartCount() {
        this.heartCountSpan.textContent = this.heartCount;
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    new HeartCard();
});

// Клавиатурные сокращения
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        document.getElementById('playBtn').click();
    }
    if (e.code === 'Escape') {
        document.getElementById('stopBtn').click();
    }
});
