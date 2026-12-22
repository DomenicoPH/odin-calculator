const displayScreen = document.querySelector('#display');
const numbers = document.querySelectorAll('.number');
const operators = document.querySelectorAll('.operator');
const key9 = document.querySelector('#key9');
const key8 = document.querySelector('#key8');
const key7 = document.querySelector('#key7');
const key6 = document.querySelector('#key6');
const key5 = document.querySelector('#key5');
const key4 = document.querySelector('#key4');
const key3 = document.querySelector('#key3');
const key2 = document.querySelector('#key2');
const key1 = document.querySelector('#key1');
const key0 = document.querySelector('#key0');
const keyDecimal = document.querySelector('#keyDecimal');
const keyPlus = document.querySelector('#keyPlus');
const keyMinus = document.querySelector('#keyMinus');
const keyMultiply = document.querySelector('#keyMultiply');
const keyDivide = document.querySelector('#keyDivide');
const keyEqual = document.querySelector('#keyEquals');
const keyClear = document.querySelector('#keyClear');

let firstNumber = '';
let secondNumber = '';
let operator = '';
let result = 0;
let hasResult = false;
let hasError = false;

for(let i = 0; i < numbers.length; i++){
    numbers[i].addEventListener('click', printNumber)
}

for(let i = 0; i < operators.length; i++){
    operators[i].addEventListener('click', printOperator)
}

keyDecimal.addEventListener('click', printDecimal);

keyEqual.addEventListener('click', printResult);

keyClear.addEventListener('click', clear);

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

// operations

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