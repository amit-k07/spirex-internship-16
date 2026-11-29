const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");

let currentInput = "0";
let previousInput = "";
let operator = null;
let shouldReset = false;

function updateDisplay() {

    currentDisplay.textContent = currentInput;

    previousDisplay.textContent =
        previousInput && operator
        ? previousInput + " " + operator
        : "";

}

function inputNumber(number) {

    if (currentInput === "Error" || shouldReset) {
        currentInput = number;
        shouldReset = false;
    } else {
        currentInput =
            currentInput === "0"
            ? number
            : currentInput + number;
    }

    updateDisplay();
}

function inputDecimal() {

    if (currentInput === "Error" || shouldReset) {
        currentInput = "0.";
        shouldReset = false;
    } else if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}

function chooseOperator(selectedOperator) {

    if (currentInput === "Error") return;

    if (operator && !shouldReset) {
        calculate();

        if (currentInput === "Error") return;
    }

    previousInput = currentInput;
    operator = selectedOperator;
    shouldReset = true;

    updateDisplay();
}

function calculate() {

    if (!operator || !previousInput || currentInput === "Error") {
        return;
    }

    const first = parseFloat(previousInput);
    const second = parseFloat(currentInput);

    let result;

    switch (operator) {

        case "+":
            result = first + second;
            break;

        case "-":
            result = first - second;
            break;

        case "*":
            result = first * second;
            break;

        case "/":

            if (second === 0) {

                currentInput = "Error";
                previousInput = "";
                operator = null;
                shouldReset = true;

                updateDisplay();
                return;
            }

            result = first / second;
            break;
    }

    currentInput = Number(result.toPrecision(12)).toString();

    previousInput = "";
    operator = null;
    shouldReset = true;

    updateDisplay();
}

function clearCalculator() {

    currentInput = "0";
    previousInput = "";
    operator = null;
    shouldReset = false;

    updateDisplay();
}

function deleteNumber() {

    if (currentInput === "Error" || shouldReset) {
        currentInput = "0";
        shouldReset = false;
    } else {

        currentInput = currentInput.length > 1
            ? currentInput.slice(0, -1)
            : "0";

    }

    updateDisplay();
}

document.querySelectorAll("[data-number]").forEach(button => {

    button.addEventListener("click", () => {
        inputNumber(button.dataset.number);
    });

});

document.querySelectorAll("[data-operator]").forEach(button => {

    button.addEventListener("click", () => {
        chooseOperator(button.dataset.operator);
    });

});

document.querySelectorAll("[data-action]").forEach(button => {

    button.addEventListener("click", () => {

        const action = button.dataset.action;

        if (action === "clear") clearCalculator();

        if (action === "delete") deleteNumber();

        if (action === "decimal") inputDecimal();

        if (action === "calculate") calculate();

    });

});

document.addEventListener("keydown", event => {

    if (/^[0-9]$/.test(event.key)) {
        inputNumber(event.key);
    }

    if (["+", "-", "*", "/"].includes(event.key)) {
        chooseOperator(event.key);
    }

    if (event.key === ".") {
        inputDecimal();
    }

    if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculate();
    }

    if (event.key === "Backspace") {
        deleteNumber();
    }

    if (event.key === "Escape") {
        clearCalculator();
    }

});

updateDisplay();