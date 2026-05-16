(function initTask6RpnCalculator() {
    const display = document.getElementById('display');
    const buttonsRoot = document.getElementById('buttons');
    const keys = ['(', ')', 'C', '/', '7', '8', '9', '*', '4', '5', '6', '-', '1', '2', '3', '+', '0', '='];
    let expression = '';

    const priority = { '+': 1, '-': 1, '*': 2, '/': 2 };

    function render() {
        display.value = expression || '0';
    }

    function tokenize(source) {
        return source.match(/\d+|[()+\-*/]/g) || [];
    }

    function toRpn(tokens) {
        const output = [];
        const stack = [];

        tokens.forEach(function processToken(token) {
            if (/^\d+$/.test(token)) {
                output.push(token);
            } else if (token in priority) {
                while (stack.length > 0) {
                    const top = stack[stack.length - 1];
                    if (!(top in priority) || priority[top] < priority[token]) break;
                    output.push(stack.pop());
                }
                stack.push(token);
            } else if (token === '(') {
                stack.push(token);
            } else if (token === ')') {
                while (stack.length > 0 && stack[stack.length - 1] !== '(') {
                    output.push(stack.pop());
                }
                if (stack.pop() !== '(') {
                    throw new Error('Скобки несбалансированы');
                }
            }
        });

        while (stack.length > 0) {
            const op = stack.pop();
            if (op === '(') throw new Error('Скобки несбалансированы');
            output.push(op);
        }

        return output;
    }

    function evalRpn(rpn) {
        const stack = [];

        rpn.forEach(function applyToken(token) {
            if (/^\d+$/.test(token)) {
                stack.push(Number(token));
                return;
            }

            const b = stack.pop();
            const a = stack.pop();

            if (a === undefined || b === undefined) {
                throw new Error('Некорректное выражение');
            }

            if (token === '+') stack.push(a + b);
            if (token === '-') stack.push(a - b);
            if (token === '*') stack.push(a * b);
            if (token === '/') {
                if (b === 0) throw new Error('Деление на ноль');
                stack.push(a / b);
            }
        });

        if (stack.length !== 1) {
            throw new Error('Некорректное выражение');
        }

        return stack[0];
    }

    function onKey(key) {
        if (key === 'C') {
            expression = '';
            render();
            return;
        }

        if (key === '=') {
            try {
                const tokens = tokenize(expression);
                const rpn = toRpn(tokens);
                expression = String(evalRpn(rpn));
            } catch (_error) {
                expression = 'Ошибка';
            }
            render();
            return;
        }

        if (expression === 'Ошибка') {
            expression = '';
        }

        expression += key;
        render();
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