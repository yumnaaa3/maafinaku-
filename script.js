document.addEventListener('DOMContentLoaded', function() {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const result = document.getElementById('result');
    const bgMusic = document.getElementById('bgMusic');
    
    let isForgiven = false;
    let moveCount = 0;
    
    // Auto-play music when page loads
    function startMusic() {
        bgMusic.play().catch(function(error) {
            console.log("Auto-play prevented. User needs to interact first.");
        });
    }
    
    // Try to start music immediately
    startMusic();
    
    // Also try to start music on first user interaction
    document.addEventListener('click', function() {
        if (bgMusic.paused) {
            startMusic();
        }
    }, { once: true });
    
    // No button functionality - moves around when clicked
    noBtn.addEventListener('click', function() {
        if (!isForgiven) {
            moveCount++;
            moveNoButton();
            
            // Add some fun text changes while moving
            const originalText = noBtn.innerHTML;
            const funTexts = ['😤', '😝', '😜', '🤪', '😋'];
            let textIndex = 0;
            
            noBtn.innerHTML = funTexts[textIndex];
            
            // Change text back after movement
            setTimeout(() => {
                noBtn.innerHTML = originalText;
            }, 1000);
        }
    });
    
    // Function to move the no button to a random position
    function moveNoButton() {
        const container = document.querySelector('.buttons-container');
        const containerRect = container.getBoundingClientRect();
        const buttonRect = noBtn.getBoundingClientRect();
        
        // Calculate safe boundaries within the container
        const maxX = containerRect.width - buttonRect.width;
        const maxY = containerRect.height - buttonRect.height;
        
        // Generate random position within container bounds
        const newX = Math.random() * maxX;
        const newY = Math.random() * maxY;
        
        // Apply smooth movement
        noBtn.style.transition = 'all 0.5s ease';
        noBtn.style.left = newX + 'px';
        noBtn.style.top = newY + 'px';
        
        // Add moving class for styling
        noBtn.classList.add('moving');
        
        // Remove moving class after animation
        setTimeout(() => {
            noBtn.classList.remove('moving');
        }, 500);
    }
    
    // Yes button functionality
    yesBtn.addEventListener('click', function() {
        // Reset no button position
        noBtn.style.left = '';
        noBtn.style.top = '';
        noBtn.classList.remove('moving', 'spinning');
        noBtn.disabled = true;
        
        // Show celebration message
        result.innerHTML = 'Yayyy! Terima kasih sayang! 💕✨ Kamu dimaafin! 😊';
        result.style.display = 'block';
        
        // Create celebration effects
        createCelebration();
        
        // Open WhatsApp with automatic message
        setTimeout(() => {
            const phoneNumber = '6281223908668'; // Nomor WA: 081223908668 (format internasional)
            const message = `Hai sayang! 💕✨

Aku mau bilang kalau kamu dimaafin! 😊

Terima kasih udah mau maafin aku, aku janji bakal lebih baik lagi ke depannya! 💖

Love you! 💕😘`;
            const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
            window.open(whatsappURL, '_blank');
        }, 2000);
    });
    
    // Create celebration effects
    function createCelebration() {
        const emojis = ['💕', '✨', '💖', '🌸', '🎀', '💝', '💕', '✨', '💖', '🌸'];
        
        for (let i = 0; i < 10; i++) {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = emojis[i];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDelay = Math.random() * 2 + 's';
            heart.style.color = ['#ff6b9d', '#fd79a8', '#fdcb6e', '#ff9a9e', '#fecfef'][Math.floor(Math.random() * 5)];
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 8000);
        }
    }
});
