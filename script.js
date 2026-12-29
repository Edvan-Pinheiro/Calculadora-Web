document.addEventListener("DOMContentLoaded", function() {
    const buttons = document.querySelectorAll(".btn");
    const result = document.getElementById("result");
    let currentInput = "";
    let operator = null;
    let memory = null;
    let shouldResetInput = false;

    buttons.forEach(button => {
        button.addEventListener("click", function() {
            const value = button.textContent;

            if (button.classList.contains("equal")) {
                calculate();
            } else if (value === "C") {
                clear();
            } else if (value === "⌫") {
                backspace();
            } else if (value === "±") {
                toggleSign();
            } else if (isOperator(value)) {
                setOperator(value);
            } else {
                appendValue(value);
            }
        });
    });

    function isOperator(value) {
        return ["+", "-", "×", "÷", "%", "1/x", "x²", "√x"].includes(value);
    }

    function appendValue(value) {
        if (shouldResetInput) {
            currentInput = value;
            shouldResetInput = false;
        } else {
            currentInput += value;
        }
        updateDisplay(currentInput);
    }

    function updateDisplay(value) {
        result.textContent = value;
    }

    function clear() {
        currentInput = "";
        operator = null;
        memory = null;
        shouldResetInput = false;
        updateDisplay("0");
    }

    function backspace() {
        currentInput = currentInput.slice(0, -1);
        updateDisplay(currentInput || "0");
    }

    function toggleSign() {
        currentInput = (parseFloat(currentInput) * -1).toString();
        updateDisplay(currentInput);
    }

    function setOperator(op) {
        if (operator && !shouldResetInput) {
            calculate();
        }
        operator = op;
        memory = currentInput;
        shouldResetInput = true;
    }

    function calculate() {
        if (!operator || shouldResetInput) return;

        let result;
        const currentValue = parseFloat(currentInput);
        const memoryValue = parseFloat(memory);

        switch (operator) {
            case "+":
                result = memoryValue + currentValue;
                break;
            case "-":
                result = memoryValue - currentValue;
                break;
            case "×":
                result = memoryValue * currentValue;
                break;
            case "÷":
                result = memoryValue / currentValue;
                break;
            case "%":
                result = memoryValue % currentValue;
                break;
            case "1/x":
                result = 1 / currentValue;
                break;
            case "x²":
                result = currentValue ** 2;
                break;
            case "√x":
                result = Math.sqrt(currentValue);
                break;
            default:
                return;
        }

        currentInput = result.toString();
        operator = null;
        shouldResetInput = true;
        updateDisplay(currentInput);
    }
});