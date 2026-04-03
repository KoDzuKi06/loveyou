class LoveTree {
    constructor() {
        this.startDate = new Date('2023-04-04'); // Дата по умолчанию - год назад
        this.timerInterval = null;
        this.init();
    }

    init() {
        // Создать падающие сердца
        this.createFallingHearts();
        // Заполнить дерево сердцами
        this.fillTreeWithHearts();
        // Запустить таймер
        this.startTimer();
    }

    createFallingHearts() {
        const fallingContainer = document.querySelector('.falling-hearts');
        
        // Создать первый батч сердец
        this.createHeartBatch(fallingContainer);
        
        // Создавать новые сердца каждые 300ms
        setInterval(() => {
            this.createHeartBatch(fallingContainer);
        }, 300);
    }

    createHeartBatch(container) {
        const heart = document.createElement('div');
        heart.className = 'fall-heart';
        
        const startX = Math.random() * window.innerWidth;
        const duration = 5 + Math.random() * 3;
        const delay = Math.random() * 2;
        const size = 15 + Math.random() * 25;
        
        const colors = ['#ff1744', '#ff6b9d', '#ff5583', '#ec407a', '#fc4b77'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        // Создать SVG сердце
        const svg = this.createFallingHeartSVG(color, size);
        heart.appendChild(svg);
        
        heart.style.left = startX + 'px';
        heart.style.top = '-50px';
        heart.style.animationDuration = duration + 's';
        heart.style.animationDelay = delay + 'ms';

        container.appendChild(heart);

        setTimeout(() => heart.remove(), (duration + delay / 1000) * 1000);
    }

    createFallingHeartSVG(color, size) {
        const ns = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(ns, 'svg');
        svg.setAttribute('viewBox', '0 0 100 100');
        svg.setAttribute('width', size);
        svg.setAttribute('height', size);
        svg.style.filter = 'drop-shadow(0 2px 3px rgba(0,0,0,0.2))';
        
        const path = document.createElementNS(ns, 'path');
        path.setAttribute('d', 'M50,95 C20,70 5,55 5,40 C5,25 15,15 25,15 C35,15 45,25 50,35 C55,25 65,15 75,15 C85,15 95,25 95,40 C95,55 80,70 50,95');
        path.setAttribute('fill', color);
        path.setAttribute('opacity', '0.8');
        
        svg.appendChild(path);
        return svg;
    }

    fillTreeWithHearts() {
        const treeHeart = document.querySelector('.tree-heart');
        
        // Очистить старые элементы
        let oldGrid = treeHeart.querySelector('.heart-grid');
        if (oldGrid) oldGrid.remove();
        
        // Создать сетку мозаики для формы сердца
        const heartGrid = document.createElement('div');
        heartGrid.className = 'heart-grid';
        
        // Паттерн сердца (18x17 сетка, где 1 = кусочек)
        const heartPattern = [
            [0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0],
            [0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0],
            [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0],
            [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        ];
        
        const pieceSize = 16;
        const gapSize = 2;
        const cols = heartPattern[0].length;
        const rows = heartPattern.length;
        
        // Общие размеры
        const totalWidth = cols * (pieceSize + gapSize);
        const totalHeight = rows * (pieceSize + gapSize);
        
        // Центрируем сетку
        const offsetX = (350 - totalWidth) / 2;
        const offsetY = (400 - totalHeight) / 2;
        
        let pieceIndex = 0;
        
        // Создать кусочки по паттерну
        heartPattern.forEach((row, y) => {
            row.forEach((cell, x) => {
                if (cell === 1) {
                    const piece = document.createElement('div');
                    piece.className = 'heart-piece-item';
                    
                    // Позиционирование
                    piece.style.left = (offsetX + x * (pieceSize + gapSize)) + 'px';
                    piece.style.top = (offsetY + y * (pieceSize + gapSize)) + 'px';
                    
                    // Задержка анимации для волнообразного эффекта
                    // От центра вверх-вниз
                    const centerY = rows / 2;
                    const centerX = cols / 2;
                    const distance = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
                    const delay = distance * 30; // в миллисекундах
                    piece.style.animationDelay = (delay % 3000) + 'ms';
                    
                    // Разная скорость для каждого кусочка
                    const speedVariation = 0.8 + Math.random() * 0.4;
                    piece.style.animationDuration = (3 * speedVariation) + 's,' + (2 * speedVariation) + 's';
                    
                    // Случайный оттенок
                    const colors = [
                        'linear-gradient(135deg, #ff6b9d 0%, #ff1744 50%, #c41e3a 100%)',
                        'linear-gradient(135deg, #ff5583 0%, #ec407a 50%, #d32f2f 100%)',
                        'linear-gradient(135deg, #fc4b77 0%, #f4405c 50%, #b71c1c 100%)',
                    ];
                    piece.style.background = colors[pieceIndex % colors.length];
                    
                    heartGrid.appendChild(piece);
                    pieceIndex++;
                }
            });
        });
        
        treeHeart.appendChild(heartGrid);
    }

    createHeartSVG(color, size) {
        const ns = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(ns, 'svg');
        svg.classList.add('heart-svg');
        svg.setAttribute('viewBox', '0 0 100 100');
        svg.setAttribute('width', size);
        svg.setAttribute('height', size);
        
        // Дефиниции для градиента
        const defs = document.createElementNS(ns, 'defs');
        
        const gradient = document.createElementNS(ns, 'linearGradient');
        gradient.setAttribute('id', `heartGrad-${Math.random()}`);
        gradient.setAttribute('x1', '0%');
        gradient.setAttribute('y1', '0%');
        gradient.setAttribute('x2', '100%');
        gradient.setAttribute('y2', '100%');
        
        const stop1 = document.createElementNS(ns, 'stop');
        stop1.setAttribute('offset', '0%');
        stop1.setAttribute('stop-color', this.lightenColor(color, 20));
        stop1.setAttribute('stop-opacity', '1');
        
        const stop2 = document.createElementNS(ns, 'stop');
        stop2.setAttribute('offset', '100%');
        stop2.setAttribute('stop-color', this.darkenColor(color, 30));
        stop2.setAttribute('stop-opacity', '1');
        
        gradient.appendChild(stop1);
        gradient.appendChild(stop2);
        defs.appendChild(gradient);
        svg.appendChild(defs);
        
        // Путь сердца с фильтром тени
        const filter = document.createElementNS(ns, 'filter');
        filter.setAttribute('id', `shadow-${Math.random()}`);
        const feDropShadow = document.createElementNS(ns, 'feDropShadow');
        feDropShadow.setAttribute('dx', '1');
        feDropShadow.setAttribute('dy', '2');
        feDropShadow.setAttribute('stdDeviation', '2');
        feDropShadow.setAttribute('flood-opacity', '0.2');
        filter.appendChild(feDropShadow);
        defs.appendChild(filter);
        
        // Сердце
        const path = document.createElementNS(ns, 'path');
        path.setAttribute('d', 'M50,95 C20,70 5,55 5,40 C5,25 15,15 25,15 C35,15 45,25 50,35 C55,25 65,15 75,15 C85,15 95,25 95,40 C95,55 80,70 50,95');
        path.setAttribute('fill', `url(#${gradient.getAttribute('id')})`);
        path.setAttribute('filter', `url(#${filter.getAttribute('id')})`);
        path.style.transition = 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        svg.appendChild(path);
        
        // Блик света
        const shine = document.createElementNS(ns, 'ellipse');
        shine.setAttribute('cx', '35');
        shine.setAttribute('cy', '30');
        shine.setAttribute('rx', '12');
        shine.setAttribute('ry', '10');
        shine.setAttribute('fill', 'white');
        shine.setAttribute('opacity', '0.25');
        shine.setAttribute('filter', `url(#${filter.getAttribute('id')})`);
        svg.appendChild(shine);
        
        return svg;
    }

    lightenColor(color, percent) {
        const num = parseInt(color.replace('#', ''), 16);
        const amt = Math.round(2.55 * percent);
        const R = Math.min(255, (num >> 16) + amt);
        const G = Math.min(255, (num >> 8 & 0x00FF) + amt);
        const B = Math.min(255, (num & 0x0000FF) + amt);
        return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
    }

    darkenColor(color, percent) {
        const num = parseInt(color.replace('#', ''), 16);
        const amt = Math.round(2.55 * percent);
        const R = Math.max(0, (num >> 16) - amt);
        const G = Math.max(0, (num >> 8 & 0x00FF) - amt);
        const B = Math.max(0, (num & 0x0000FF) - amt);
        return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
    }

    startTimer() {
        const updateTimer = () => {
            const now = new Date();
            const diff = now - this.startDate;

            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);

            document.getElementById('days').textContent = days;
            document.getElementById('hours').textContent = String(hours).padStart(2, '0');
            document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
            document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
        };

        updateTimer();
        this.timerInterval = setInterval(updateTimer, 1000);
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    new LoveTree();
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
