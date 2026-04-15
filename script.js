document.addEventListener('DOMContentLoaded', () => {
    const book = document.getElementById('book');
    const leaves = document.querySelectorAll('.leaf');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const pageTurnSound = document.getElementById('pageTurnSound');
    
    let currentLeaf = 0;
    const totalLeaves = leaves.length;

    // Initialize Z-Index Stacking
    function updateZIndices() {
        leaves.forEach((leaf, index) => {
            if (index < currentLeaf) {
                // Flipped leaves
                leaf.style.zIndex = totalLeaves + index;
            } else {
                // Not yet flipped
                leaf.style.zIndex = totalLeaves - index;
            }
        });
    }

    function openBook() {
        if (currentLeaf < totalLeaves) {
            playSound();
            leaves[currentLeaf].classList.add('flipped');
            currentLeaf++;
            updateZIndices();
        }
    }

    function closePage() {
        if (currentLeaf > 0) {
            playSound();
            currentLeaf--;
            leaves[currentLeaf].classList.remove('flipped');
            updateZIndices();
        }
    }

    function playSound() {
        pageTurnSound.currentTime = 0;
        pageTurnSound.play().catch(e => console.log('Audio wait for interaction:', e));
    }

    // Event Listeners
    nextBtn.addEventListener('click', openBook);
    prevBtn.addEventListener('click', closePage);

    // Click on the book itself to turn
    book.addEventListener('click', (e) => {
        // Calculate if click is on the left or right side
        const rect = book.getBoundingClientRect();
        const x = e.clientX - rect.left;
        
        if (x > rect.width / 2) {
            openBook();
        } else {
            closePage();
        }
    });

    // Particle background animation
    function createParticles() {
        const particlesContainer = document.getElementById('particles');
        const count = 30;
        const magicEmojis = ['❤️', '✨', '🌸', '🦋', '🌟', '🌙'];
        
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.textContent = magicEmojis[Math.floor(Math.random() * magicEmojis.length)];
            
            const size = Math.random() * 20 + 10;
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            const delay = Math.random() * 10;
            const duration = Math.random() * 15 + 10;
            
            particle.style.cssText = `
                position: absolute;
                font-size: ${size}px;
                left: ${posX}%;
                top: ${posY}%;
                opacity: 0.3;
                pointer-events: none;
                animation: float ${duration}s linear infinite;
                animation-delay: -${delay}s;
            `;
            
            particlesContainer.appendChild(particle);
        }
    }

    // Magic Cursor Trail
    document.addEventListener('mousemove', (e) => {
        if (Math.random() > 0.8) { // Only create sparkles occasionally for performance
            const sparkle = document.createElement('div');
            sparkle.className = 'magic-sparkle';
            sparkle.textContent = '✨';
            sparkle.style.left = e.clientX + 'px';
            sparkle.style.top = e.clientY + 'px';
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 800);
        }
    });

    // Add particle keyframes to the document
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0% { transform: translate(0, 0) rotate(0deg); opacity: 0; }
            10% { opacity: 0.4; }
            90% { opacity: 0.4; }
            100% { transform: translate(100px, -150px) rotate(360deg); opacity: 0; }
        }
    `;
    document.head.appendChild(style);

    createParticles();
    updateZIndices();
});
