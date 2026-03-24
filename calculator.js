let display = document.getElementById('display');
let isAdvanced = false;

function appendToDisplay(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function calculate() {
    try {
        let expression = display.value;
        // Replace ^ with ** for exponentiation
        expression = expression.replace(/\^/g, '**');
        // Evaluate the expression
        let result = eval(expression);
        display.value = result;
    } catch (error) {
        display.value = 'Error';
    }
}

function toggleAdvanced() {
    const advanced = document.getElementById('advanced');
    const calculator = document.querySelector('.calculator');
    if (isAdvanced) {
        advanced.style.display = 'none';
        calculator.classList.remove('expanded');
        isAdvanced = false;
    } else {
        advanced.style.display = 'grid';
        calculator.classList.add('expanded');
        isAdvanced = true;
    }
}

// Allow keyboard input
document.addEventListener('keydown', function(event) {
    const key = event.key;
    if (key >= '0' && key <= '9') {
        appendToDisplay(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/' || key === '.') {
        appendToDisplay(key);
    } else if (key === 'Enter') {
        calculate();
    } else if (key === 'Escape') {
        clearDisplay();
    } else if (key === '(') {
        appendToDisplay('(');
    } else if (key === ')') {
        appendToDisplay(')');
    }
});