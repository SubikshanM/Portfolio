// --- JavaScript for Interactive Features ---

// 1. Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });
    });
});

// 2. Set the current year in the footer
document.getElementById('current-year').textContent = new Date().getFullYear();

// 3. Cursor Sparkle Effect
const sparkleContainer = document.querySelector('.sparkle-container');

document.addEventListener('mousemove', (e) => {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = `${e.clientX}px`;
    sparkle.style.top = `${e.clientY}px`;
    
    sparkleContainer.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
    }, 1000);
});