const calculateText = document.querySelector('.displayText');
const numbers = document.querySelectorAll(".number");
const operators = document.querySelectorAll(".operator");
const clearButton = document.querySelector(".clear");
let equateCheck = false;
for(let i = 0; i < numbers.length; i++){
    numbers[i].addEventListener("click", function (e){
        newNumber(e.target.dataset.numValue);
    });
}
for(let i = 0; i < operators.length; i++){
    operators[i].addEventListener("click", function(e){
        calculateText.textContent = e.target.dataset.numValue;
        newOperator(e.target.dataset.numValue);
    });
}

clearButton.addEventListener("click", clear);
function add(a,b){
    return a + b;
}
function subtract(a,b){
    return a - b;
}
function multiply(a,b){
    return a * b;
}
function divide(a,b){
    return Math.round(a/b);
}

let data = {
    numOne: null,
    numTwo: null,
    operator: null,
}
function newNumber(num){
    if(equateCheck){
        clear();
        console.log("equateCheck turned false by new number");
        equateCheck = false;
    }
    if(data.numOne === null){
        data.numOne = num;
        calculateText.textContent = data.numOne;
        console.table(data);
    } else if(data.operator === null){
        data.numOne = data.numOne + num;
        calculateText.textContent = data.numOne;
        console.table(data);
    } else if(data.numTwo === null){
        data.numTwo = num;
        calculateText.textContent = data.numTwo;
        console.table(data);
    } else {
        data.numTwo += num;
        calculateText.textContent = data.numTwo;
        console.table(data);
    }
}
function newOperator(operator){
    if(operator == "="){
        console.log(data.operator);
        operate(Number(data.numOne), Number(data.numTwo), data.operator);
    } else if (data.operator === null){ 
        data.operator = operator;
        console.table(data);
        console.log("equateCheck turned false by new operator");
        equateCheck = false;
    } else {
        operate(Number(data.numOne), Number(data.numTwo), data.operator);
        console.table(data);
        data.operator = operator;
        console.log("equateCheck turned false by new operator");
        equateCheck = false;
    }
}
function clear(){
    data.numOne = null;
    data.numTwo = null;
    data.operator = null;
    calculateText.textContent = "";
}

function operate(numOne, numTwo, operator){
    if(operator == "+"){
        data.numOne = String(add(numOne, numTwo));
        data.numTwo = null;
        data.operator = null;
        calculateText.textContent = data.numOne;
    }
    if(operator == "-"){
        data.numOne = String(subtract(numOne, numTwo));
        data.numTwo = null;
        data.operator = null;
        calculateText.textContent = data.numOne;
    }
    if(operator == "*"){
        data.numOne = String(multiply(numOne, numTwo));
        data.numTwo = null;
        data.operator = null;
        calculateText.textContent = data.numOne;
    }
    if(operator == "/"){
        data.numOne = String(divide(numOne, numTwo));
        data.numTwo = null;
        data.operator = null;
        calculateText.textContent = data.numOne;
    }
    equateCheck = true;
    console.log("equateCheck turned true");
    console.log(equateCheck);
}