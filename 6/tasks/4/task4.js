(function initTask4ClickRate() {
    const countKey = 'lab6_rate_count';
    const startKey = 'lab6_rate_started_at';

    const counterElement = document.getElementById('counter');
    const rateElement = document.getElementById('rate');
    const clickButton = document.getElementById('click-btn');
    const resetButton = document.getElementById('reset-btn');

    let count = Number(localStorage.getItem(countKey) || 0);
    let startedAt = Number(localStorage.getItem(startKey) || Date.now());

    function render() {
        counterElement.textContent = String(count);
        const seconds = Math.max((Date.now() - startedAt) / 1000, 1);
        const rate = count / seconds;
        rateElement.textContent = 'Средняя скорость: ' + rate.toFixed(2) + ' кликов/сек';
    }

    clickButton.addEventListener('click', function handleClick() {
        count += 1;
        localStorage.setItem(countKey, String(count));
        localStorage.setItem(startKey, String(startedAt));
        render();
    });

    resetButton.addEventListener('click', function handleReset() {
        count = 0;
        startedAt = Date.now();
        localStorage.setItem(countKey, '0');
        localStorage.setItem(startKey, String(startedAt));
        render();
    });

    setInterval(render, 500);
    render();
})();