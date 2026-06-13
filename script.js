// grab the elements from HTML
let display = document.getElementById('display');
let expression = document.getElementById('expression');

// remember if we just pressed "="
let justCalculated = false;

// ── Button clicks ──────────────────────────────────────────────
document.querySelectorAll('button').forEach(function (button) {//selects all button on the page anf for each button adds functionality of listening event on click which is to display content on key pressed
    button.addEventListener('click', function () {
        handleInput(button.textContent);
    });
});

// ── Keyboard presses ───────────────────────────────────────────
document.addEventListener('keydown', function (event) {
    // map keyboard keys to the same text as buttons
    if (event.key === 'Enter') handleInput('=');
    else if (event.key === 'Backspace') handleInput('DEL');
    else if (event.key === 'Escape') handleInput('AC');
    else handleInput(event.key);
});

// ── One function handles everything ───────────────────────────
function handleInput(value) {

    if (value === 'AC') {
        // clear screen and expression preview
        display.value = '';
        expression.textContent = '';
        justCalculated = false;

    } else if (value === 'DEL') {
        // remove last character
        display.value = display.value.slice(0, -1);

    } else if (value === '=') {
        // show expression preview e.g. "5 + 3 ="
        expression.textContent = display.value + ' =';

        try {
            let result = eval(display.value);

            // fix floating point e.g. 0.1+0.2 = 0.3 not 0.30000000000000004
            result = parseFloat(result.toPrecision(10));

            display.value = result;
            justCalculated = true;

        } catch (error) {
            display.value = 'Error';
            justCalculated = true;
        }

    } else {
        // it's a number or operator button

        // if we just got an answer and user types a NUMBER, start fresh
        if (justCalculated && !isNaN(value)) {
            display.value = '';
            expression.textContent = '';
        }
        justCalculated = false;

        display.value = display.value + value;
    }
}
