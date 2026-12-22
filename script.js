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
const keyPlus = document.querySelector('#keyPlus');
const keyMinus = document.querySelector('#keyMinus');
const keyMultiply = document.querySelector('#keyMultiply');
const keyDivide = document.querySelector('#keyDivide');
const keyEqual = document.querySelector('#keyEquals');
const keyClear = document.querySelector('#keyClear');

let firstNumber = '';
let secondNumber = '';
let operator = '';
let result = '';

for(let i = 0; i < numbers.length; i++){
    numbers[i].addEventListener('click', printNumber)
}

for(let i = 0; i < operators.length; i++){
    operators[i].addEventListener('click', printOperator)
}

keyEqual.addEventListener('click', function(){
    if(firstNumber && secondNumber && operator){
        result = operate(firstNumber, secondNumber, operator);
        displayScreen.textContent = result;
    }
})


keyClear.addEventListener('click', function(){
    firstNumber = '';
    secondNumber = '';
    operator = '';
    result = '';
    displayScreen.textContent = '';
})

function printNumber(e){
    if(operator === "") firstNumber += e.target.value;
    else secondNumber += e.target.value;
    displayScreen.textContent = firstNumber + operator + secondNumber;
}

function printOperator(e){
    if(firstNumber === "" || secondNumber !== "" || operator !== "") return;
    operator = e.target.value;
    displayScreen.textContent += operator;
}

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
    return a / b;
}

function operate(operator1, operator2, operation){
    let a = Number(operator1);
    let b = Number(operator2);
    switch(operation){
        case "+":
            return add(a, b);
            break;
        case "-":
            return subtract(a, b);
            break;
        case "*":
            return multiply(a, b);
            break;
        case "/":
            return divide(a, b);
            break;
    }
}