document.getElementById("restart-button").addEventListener('click', () => {
    // Force animation restart
    const elements = [
        document.querySelector('.animation-container'),
        document.querySelector('.star'),
        document.getElementById('strokeRevealRect'),
        document.getElementById('clipRect'),
        document.querySelector('.text')
    ];

    elements.forEach(el => {
        if (el) {
            el.style.animation = 'none';
            setTimeout(() => {
                el.style.animation = '';
            }, 10);
        }
    });
});