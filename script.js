const displayScreen = document.querySelector('#display');
const numbers = document.querySelectorAll('.number');
const operators = document.querySelectorAll('.operator');
const keyDecimal = document.querySelector('#keyDecimal');
const keyPlus = document.querySelector('#keySum');
const keyMinus = document.querySelector('#keySubtract');
const keyMultiply = document.querySelector('#keyMultiply');
const keyDivide = document.querySelector('#keyDivide');
const keyEqual = document.querySelector('#keyEquals');
const keyClear = document.querySelector('#keyClear');
const keyBackspace = document.querySelector('#keyBackspace');

let firstNumber = '';
let secondNumber = '';
let operator = '';
let result = 0;
let hasResult = false;
let hasError = false;

// Events:

for(let i = 0; i < numbers.length; i++){
    numbers[i].addEventListener('click', printNumber)
}

for(let i = 0; i < operators.length; i++){
    operators[i].addEventListener('click', printOperator)
}

keyDecimal.addEventListener('click', printDecimal);

keyEqual.addEventListener('click', printResult);

keyClear.addEventListener('click', clear);

keyBackspace.addEventListener('click', backspace);

document.addEventListener('keydown', handleKeyboard);

// Keyboard:

function handleKeyboard(e){
    console.log(e.key);
    if(e.key >= "0" && e.key <= "9"){
        document.querySelector(`#key${e.key}`).click();
    }
    switch(e.key){
        case ".":
            keyDecimal.click();
            break;
        case "+":
            keyPlus.click();
            break;
        case "-":
            keyMinus.click();
            break;
        case "*":
            keyMultiply.click();
            break;
        case "/":
            e.preventDefault();
            keyDivide.click();
            break;
        case "Enter":
            e.preventDefault();
            keyEqual.click();
            break;
        case "Backspace":
            e.preventDefault();
            keyBackspace.click();
            break;
        case "Escape":
            e.preventDefault();
            keyClear.click();
            break;
    }
}

// Print functions:

function printNumber(e){
    if(hasResult || hasError){
        clear();
    }
    if(operator === ""){
        if(firstNumber === "0"){
            firstNumber = e.target.value;
        } else {
            firstNumber += e.target.value;
        }
    }
    else secondNumber += e.target.value;
    displayScreen.textContent = firstNumber + operator + secondNumber;
}

function printDecimal(e){
    if(hasResult || hasError){
        clear();
    }
    if(operator === ""){
        if(firstNumber === ""){
            firstNumber = "0."
        } else if(!firstNumber.includes(".")){
            firstNumber += e.target.value;
        }
    } else {
        if(secondNumber === ""){
            secondNumber = "0."
        } else if(!secondNumber.includes(".")){
            secondNumber += e.target.value;
        }
    }
    displayScreen.textContent = firstNumber + operator + secondNumber;
}

function printOperator(e){
    if(hasError) return;
    if(hasResult){
        const tmp = formatResult(result);
        clear();
        firstNumber = tmp;
    }
    if(firstNumber === "") return;
    if(secondNumber !== "" && operator !== ""){
        result = operate(firstNumber, secondNumber, operator);
        if(hasError){
            displayScreen.textContent = result;
            return;
        };
        firstNumber = formatResult(result);
        secondNumber = "";
    }
    operator = e.target.value;
    displayScreen.textContent = firstNumber + operator;
}

function printResult(){
    if(hasError) return;
    if(firstNumber && secondNumber && operator){
        result = operate(firstNumber, secondNumber, operator);
        if(hasError){
            displayScreen.textContent = result;
            return;
        } else {
            displayScreen.textContent = formatResult(result);
            hasResult = true;
        }
    }
}

// Format, clear and backspace

function formatResult(number){
    return Number.isInteger(number)
        ? number.toString()
        : parseFloat(number.toFixed(2)).toString();
}

function clear(){
    firstNumber = '';
    secondNumber = '';
    operator = '';
    result = 0;
    hasResult = false;
    hasError = false;
    displayScreen.textContent = '';
}

function backspace(){
    if(hasError) return;
    if(hasResult){
        firstNumber = formatResult(result);
        secondNumber = "";
        operator = "";
        hasResult = false;
        result = 0;
    }
    if(secondNumber !== ""){
        secondNumber = secondNumber.slice(0, -1);
    } else if(operator !== ""){
        operator = operator.slice(0, -1);
    } else {
        firstNumber = firstNumber.slice(0, -1);
    }
    displayScreen.textContent = firstNumber + operator + secondNumber;
}

// Math Operations

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if(a === 0 && b === 0){
        hasError = true;
        return "Error: Indeterminado";
    } 
    if(b === 0){
        hasError = true;
        return "Error: División entre cero";
    } 
    return a / b;
}

function operate(operator1, operator2, operation){
    let a = Number(operator1);
    let b = Number(operator2);
    switch(operation){
        case "+":
            return add(a, b);
        case "-":
            return subtract(a, b);
        case "*":
            return multiply(a, b);
        case "/":
            return divide(a, b);
    }
}