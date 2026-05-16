(function initTask3Clicker() {
    const storageKey = 'lab6_click_count';
    const counterElement = document.getElementById('counter');
    const clickButton = document.getElementById('click-btn');
    const resetButton = document.getElementById('reset-btn');

    let count = Number(localStorage.getItem(storageKey) || 0);

    function render() {
        counterElement.textContent = String(count);
    }

    clickButton.addEventListener('click', function handleClick() {
        count += 1;
        localStorage.setItem(storageKey, String(count));
        render();
    });

    resetButton.addEventListener('click', function handleReset() {
        count = 0;
        localStorage.setItem(storageKey, '0');
        render();
    });

    render();
})();