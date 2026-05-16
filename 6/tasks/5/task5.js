(function initTask5Calculator() {
    const display = document.getElementById('display');
    const buttonsRoot = document.getElementById('buttons');

    const keys = ['1', '2', '3', '+', '4', '5', '6', '-', '7', '8', '9', '*', 'C', '0', '=', '/'];

    let left = '';
    let operator = '';
    let right = '';

    function render() {
        const text = left + operator + right;
        display.value = text || '0';
    }

    function calculate(a, op, b) {
        const x = Number(a);
        const y = Number(b);

        if (op === '+') return x + y;
        if (op === '-') return x - y;
        if (op === '*') return x * y;
        if (op === '/') return y === 0 ? 'Ошибка' : x / y;
        return x;
    }

    function onKey(key) {
        if (key === 'C') {
            left = '';
            operator = '';
            right = '';
            render();
            return;
        }

        if (/^\d$/.test(key)) {
            if (!operator) {
                left += key;
            } else {
                right += key;
            }
            render();
            return;
        }

        if (['+', '-', '*', '/'].includes(key)) {
            if (!left || left === 'Ошибка') return;

            if (operator && right) {
                left = String(calculate(left, operator, right));
                right = '';
            }

            operator = key;
            render();
            return;
        }

        if (key === '=') {
            if (!left || !operator || !right) return;
            left = String(calculate(left, operator, right));
            operator = '';
            right = '';
            render();
        }
    }

    keys.forEach(function createButton(key) {
        const button = document.createElement('button');
        button.textContent = key;
        button.addEventListener('click', function handleButtonClick() {
            onKey(key);
        });
        buttonsRoot.appendChild(button);
    });

    render();
})();