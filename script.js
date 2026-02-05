// ========================================
// Valentine's Day Proposal - Interactive Script
// ========================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeFloatingHearts();
    initializeSparkles();
    initializeButtons();
});

// ========================================
// Floating Hearts Animation
// ========================================
function initializeFloatingHearts() {
    const heartsContainer = document.getElementById('hearts-container');
    const heartEmojis = ['❤️', '💕', '💖', '💗', '💓', '💝', '💘'];
    
    // Create floating hearts periodically
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
        
        heartsContainer.appendChild(heart);
        
        // Remove heart after animation completes
        setTimeout(() => {
            heart.remove();
        }, 7000);
    }, 300);
}

// ========================================
// Sparkles Canvas Animation
// ========================================
function initializeSparkles() {
    const canvas = document.getElementById('sparkles');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Resize canvas on window resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
    
    const sparkles = [];
    const sparkleColors = [
        'hsla(340, 82%, 52%, 0.8)',
        'hsla(320, 85%, 65%, 0.8)',
        'hsla(350, 100%, 88%, 0.8)',
        'hsla(0, 100%, 100%, 0.9)'
    ];
    
    class Sparkle {
        constructor() {
            this.reset();
        }
        
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.color = sparkleColors[Math.floor(Math.random() * sparkleColors.length)];
            this.life = Math.random() * 100;
            this.maxLife = 100;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.life--;
            
            if (this.life <= 0 || this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
                this.reset();
            }
        }
        
        draw() {
            const opacity = this.life / this.maxLife;
            ctx.save();
            ctx.globalAlpha = opacity;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }
    
    // Create sparkles
    for (let i = 0; i < 50; i++) {
        sparkles.push(new Sparkle());
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        sparkles.forEach(sparkle => {
            sparkle.update();
            sparkle.draw();
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// ========================================
// Button Interactions
// ========================================
function initializeButtons() {
    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');
    const buttonsContainer = document.getElementById('buttons');
    const messageContainer = document.getElementById('message');
    const responseContainer = document.getElementById('response');
    
    let noClickCount = 0;
    const noMessages = [
        "¿Estás seguro/a? 🥺",
        "¡Vamos, di que sí! 💕",
        "¡Por favor! Te prometo que será maravilloso 🌹",
        "Solo presiona el botón rosa... 💖",
        "¿De verdad vas a decir que no? 😢"
    ];
    
    // Yes button click
    btnYes.addEventListener('click', () => {
        // Hide buttons and message
        buttonsContainer.classList.add('hidden');
        messageContainer.classList.add('hidden');
        
        // Show celebration
        responseContainer.classList.add('show');
        
        // Create hearts explosion
        createHeartsExplosion();
        
        // Add extra sparkles
        createExtraSparkles();
    });
    
    // No button click - make it playful
    btnNo.addEventListener('click', () => {
        noClickCount++;
        
        if (noClickCount < noMessages.length) {
            // Change the message
            const messageP = messageContainer.querySelector('p:last-child');
            messageP.textContent = noMessages[noClickCount];
            messageP.style.animation = 'none';
            setTimeout(() => {
                messageP.style.animation = 'fadeIn 0.5s ease-out';
            }, 10);
            
            // Make Yes button bigger and No button smaller
            const yesScale = 1 + (noClickCount * 0.1);
            const noScale = 1 - (noClickCount * 0.1);
            btnYes.style.transform = `scale(${yesScale})`;
            btnNo.style.transform = `scale(${noScale})`;
            
            // Wiggle the No button
            btnNo.style.animation = 'none';
            setTimeout(() => {
                btnNo.style.animation = 'wiggle 0.5s ease';
            }, 10);
        } else {
            // After many clicks, make the No button run away
            btnNo.style.position = 'absolute';
            btnNo.style.left = Math.random() * 80 + '%';
            btnNo.style.top = Math.random() * 50 + 200 + 'px';
        }
    });
}

// ========================================
// Hearts Explosion Effect
// ========================================
function createHeartsExplosion() {
    const explosionContainer = document.getElementById('hearts-explosion');
    const heartEmojis = ['❤️', '💕', '💖', '💗', '💓', '💝', '💘', '🌹', '✨'];
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'explosion-heart';
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            
            // Random direction
            const angle = (Math.random() * 360) * (Math.PI / 180);
            const distance = Math.random() * 200 + 100;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;
            
            heart.style.setProperty('--tx', tx + 'px');
            heart.style.setProperty('--ty', ty + 'px');
            heart.style.left = '50%';
            heart.style.top = '50%';
            
            explosionContainer.appendChild(heart);
            
            // Remove after animation
            setTimeout(() => {
                heart.remove();
            }, 1000);
        }, i * 50);
    }
}

// ========================================
// Extra Sparkles on Success
// ========================================
function createExtraSparkles() {
    const canvas = document.getElementById('sparkles');
    const ctx = canvas.getContext('2d');
    
    const particles = [];
    const particleCount = 100;
    
    class Particle {
        constructor() {
            this.x = canvas.width / 2;
            this.y = canvas.height / 2;
            this.size = Math.random() * 5 + 2;
            this.speedX = (Math.random() - 0.5) * 10;
            this.speedY = (Math.random() - 0.5) * 10;
            this.color = `hsla(${Math.random() * 60 + 320}, 100%, ${Math.random() * 30 + 60}%, 1)`;
            this.life = 60;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.speedY += 0.3; // Gravity
            this.life--;
            this.size *= 0.97;
        }
        
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    function animateParticles() {
        particles.forEach((particle, index) => {
            particle.update();
            particle.draw();
            
            if (particle.life <= 0) {
                particles.splice(index, 1);
            }
        });
        
        if (particles.length > 0) {
            requestAnimationFrame(animateParticles);
        }
    }
    
    animateParticles();
}

// Add wiggle animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes wiggle {
        0%, 100% { transform: rotate(0deg); }
        25% { transform: rotate(-10deg); }
        75% { transform: rotate(10deg); }
    }
`;
document.head.appendChild(style);
