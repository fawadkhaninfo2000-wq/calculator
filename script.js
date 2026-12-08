
const display = document.getElementById("display");

let current = "0";
let previous = null;
let operator = null;
let resetNext = false;

function updateDisplay() {
    display.textContent = current;
}

function calculate(a, b, op) {
    switch (op) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "*":
            return a * b;
        case "/":
            return b === 0 ? "Error" : a / b;
    }
}

document.querySelector(".buttons").addEventListener("click", (e) => {
    const btn = e.target;
    if (btn.tagName !== "BUTTON") return;

    const action = btn.dataset.action;
    const value = btn.dataset.value;

    if (!action && value !== undefined) {
        if (value === ".") {
            if (resetNext) {
                current = "0";
                resetNext = false;
            }
            if (!current.includes(".")) current += ".";
        } else {
            if (resetNext || current === "0" || current === "Error") {
                current = value;
                resetNext = false;
            } else if (current.replace("-", "").length < 12) {
                current += value;
            }
        }
    }

    if (action === "clear") {
        current = "0";
        previous = null;
        operator = null;
        resetNext = false;
    }

    if (action === "sign" && current !== "Error") {
        current = String(Number(current) * -1);
    }

    if (action === "percent" && current !== "Error") {
        current = String(Number(current) / 100);
    }

    if (action === "operator") {
        if (current === "Error") return;

        if (operator && !resetNext) {
            const result = calculate(
                previous,
                Number(current),
                operator
            );

            if (result === "Error") {
                current = "Error";
                operator = null;
                previous = null;
                updateDisplay();
                return;
            }

            current = String(Number(result.toPrecision(10)));
        }

        previous = Number(current);
        operator = value;
        resetNext = true;
    }

    if (action === "equals" && operator && previous !== null) {
        const result = calculate(
            previous,
            Number(current),
            operator
        );

        current = result === "Error"
            ? "Error"
            : String(Number(result.toPrecision(10)));

        previous = null;
        operator = null;
        resetNext = true;
    }

    updateDisplay();
});
