const buttons = document.querySelectorAll("#buttons button");

let firstNumber = 0;
let secondNumber = 0;
let operator = "";
let justCalculated = false;

// Loop through all buttons
buttons.forEach(function(button) {

    button.addEventListener('click', function() {

        const display = document.querySelector('#display');
        const expression = document.querySelector('#expression');
        const value = button.textContent;

        // Clear calculator
        if (value === 'C') {
            display.textContent = '0';
            expression.textContent = '';

            firstNumber = 0;
            secondNumber = 0;
            operator = "";
            justCalculated = false;
        }

        // Calculate result
        else if (value === '=') {
            secondNumber = Number(display.textContent);

            if (operator === '+') {
                let result = firstNumber + secondNumber;
                expression.textContent = `${firstNumber} + ${secondNumber}`;
                display.textContent = result;
                justCalculated = true;
            }

            else if (operator === '-') {
                let result = firstNumber - secondNumber;
                expression.textContent = `${firstNumber} - ${secondNumber}`;
                display.textContent = result;
                justCalculated = true;
            }

            else if (operator === '*') {
                let result = firstNumber * secondNumber;
                expression.textContent = `${firstNumber} x ${secondNumber}`;
                display.textContent = result;
                justCalculated = true;
            }

            else if (operator === '/') {
                expression.textContent = `${firstNumber} ÷ ${secondNumber}`;

                if (secondNumber !== 0) {
                    let result = firstNumber / secondNumber;
                    display.textContent = result.toFixed(2);
                } else {
                    display.textContent = 'Error';
                }

                justCalculated = true;
            }
        }

        // Percentage
        else if (value === '%') {
            let number = Number(display.textContent);
            display.textContent = number / 100;
        }

        // Backspace
        else if (value === '⌫') {
            if (display.textContent === 'Error') {
                display.textContent = '0';
            } else {
                display.textContent = display.textContent.slice(0, -1) || '0';
            }
        }

        // Addition
        else if (value === '+') {
            operator = '+';
            firstNumber = Number(display.textContent);
            display.textContent = '0';
            expression.textContent = `${firstNumber} + `;
        }

        // Subtraction
        else if (value === '-') {
            operator = '-';
            firstNumber = Number(display.textContent);
            display.textContent = '0';
            expression.textContent = `${firstNumber} - `;
        }

        // Multiplication
        else if (value === 'X') {
            operator = '*';
            firstNumber = Number(display.textContent);
            display.textContent = '0';
            expression.textContent = `${firstNumber} x `;
        }

        // Division
        else if (value === '÷') {
            operator = '/';
            firstNumber = Number(display.textContent);
            display.textContent = '0';
            expression.textContent = `${firstNumber} ÷ `;
        }

        // Decimal point
        else if (value === '.') {
            if (justCalculated) {
                display.textContent = '0.';
                justCalculated = false;
            } else if (!display.textContent.includes('.')) {
                display.textContent += '.';
            }
        }

        // Enter a new number after calculation
        else if (justCalculated) {
            display.textContent = value;
            justCalculated = false;
        }

        // Replace zero with entered number
        else if (display.textContent === '0') {display.textContent = value;
        }

        // Add digit to display
        else {
            display.textContent += value;
        }

    });
});
