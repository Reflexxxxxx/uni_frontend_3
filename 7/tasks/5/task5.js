(function initFollowCircle() {
    const playground = document.getElementById('playground');
    const circle = document.getElementById('followCircle');

    if (!playground || !circle) return;

    playground.addEventListener('mousemove', function onMove(event) {
        const rect = playground.getBoundingClientRect();
        const radius = circle.offsetWidth / 2;

        const rawX = event.clientX - rect.left;
        const rawY = event.clientY - rect.top;

        const x = Math.min(rect.width - radius, Math.max(radius, rawX));
        const y = Math.min(rect.height - radius, Math.max(radius, rawY));

        circle.style.left = x + 'px';
        circle.style.top = y + 'px';
    });
})();