const display = document.getElementById("display");
let expression = "0";
let justCalculated = false;

function setDisplay(value) {
    expression = value;
    display.value = formatExpression(value) || "0";
}

function formatExpression(value) {
    return value.replaceAll("*", "×").replaceAll("/", "÷").replaceAll("-", "−");
}

function appendToDisplay(input) {
    if (justCalculated) {
        expression = "+-*/".includes(input) ? expression + input : input;
        justCalculated = false;
    } else if (expression === "0" && input !== ".") {
        expression = "+-*/".includes(input) ? "0" + input : input;
    } else {
        expression += input;
    }
    updatePreview();
}

function updatePreview() {
    setDisplay(expression);
    if (/[0-9.)]$/.test(expression)) {
        try {
            const preview = calculateExpression(expression);
            if (Number.isFinite(preview)) {
                display.value = formatExpression(expression) + "  =  " + formatNumber(preview);
            }
        } catch {
            // Keep the current expression visible until it is complete.
        }
    }
}

function clearDisplay() {
    justCalculated = false;
    setDisplay("0");
}

function clearLastElement() {
    justCalculated = false;
    setDisplay(expression.length > 1 ? expression.slice(0, -1) : "0");
    updatePreview();
}

function calculateResult() {
    try {
        const result = calculateExpression(expression);
        if (!Number.isFinite(result)) throw new Error("Invalid result");
        setDisplay(formatNumber(result));
        justCalculated = true;
    } catch {
        setDisplay("Error");
        expression = "0";
        justCalculated = true;
    }
}

function formatNumber(number) {
    return Number.parseFloat(number.toPrecision(12)).toString();
}

function calculateExpression(source) {
    if (!/^[0-9+\-*/().\s]+$/.test(source)) throw new Error("Invalid expression");

    let index = 0;
    const skipSpaces = () => {
        while (source[index] === " ") index++;
    };
    const parseNumber = () => {
        skipSpaces();
        let number = "";
        if (source[index] === "+" || source[index] === "-") number += source[index++];
        while (/[0-9.]/.test(source[index] || "")) number += source[index++];
        if (!number || number === "." || number === "+" || number === "-") throw new Error("Invalid number");
        if ((number.match(/\./g) || []).length > 1) throw new Error("Invalid decimal");
        return Number(number);
    };
    const parsePrimary = () => {
        skipSpaces();
        if (source[index] === "(") {
            index++;
            const value = parseSum();
            skipSpaces();
            if (source[index] !== ")") throw new Error("Missing parenthesis");
            index++;
            return value;
        }
        return parseNumber();
    };
    const parseUnary = () => {
        skipSpaces();
        if (source[index] === "+" || source[index] === "-") {
            const sign = source[index++] === "-" ? -1 : 1;
            return sign * parseUnary();
        }
        return parsePrimary();
    };
    const parseProduct = () => {
        let value = parseUnary();
        while (true) {
            skipSpaces();
            if (source[index] === "*") {
                index++;
                value *= parseUnary();
            } else if (source[index] === "/") {
                index++;
                const divisor = parseUnary();
                if (divisor === 0) throw new Error("Division by zero");
                value /= divisor;
            } else {
                return value;
            }
        }
    };
    const parseSum = () => {
        let value = parseProduct();
        while (true) {
            skipSpaces();
            if (source[index] === "+") {
                index++;
                value += parseProduct();
            } else if (source[index] === "-") {
                index++;
                value -= parseProduct();
            } else {
                return value;
            }
        }
    };

    const result = parseSum();
    skipSpaces();
    if (index !== source.length) throw new Error("Invalid expression");
    return result;
}

document.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
        if (button.dataset.value) appendToDisplay(button.dataset.value);
        if (button.dataset.action === "clear") clearDisplay();
        if (button.dataset.action === "backspace") clearLastElement();
        if (button.dataset.action === "calculate") calculateResult();
        if (button.dataset.action === "(") appendToDisplay("(");
        if (button.dataset.action === ")") appendToDisplay(")");
    });
});

document.addEventListener("keydown", (event) => {
    if (/^[0-9]$/.test(event.key) || "+-*/.".includes(event.key)) {
        event.preventDefault();
        appendToDisplay(event.key);
    } else if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculateResult();
    } else if (event.key === "Escape" || event.key.toLowerCase() === "c") {
        clearDisplay();
    } else if (event.key === "Backspace") {
        event.preventDefault();
        clearLastElement();
    } else if (event.key === "(" || event.key === ")") {
        appendToDisplay(event.key);
    }
});
