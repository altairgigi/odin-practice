const digits = document.querySelectorAll(".digit");
const operations =document.querySelectorAll(".operators");
const display = document.getElementById("display");
let num1;
let num2;
let oper;

digits.forEach( dig => (
    dig.addEventListener("click", () => {
    if(display.innerText === "0"){
        display.innerHTML = dig.innerText;
    }
    else{
        display.innerHTML += dig.innerText;
    }
}
)));

operations.forEach( op => (
    op.addEventListener("click", () => {
    if(num1 === null) {
        num1 = display.innerHTML;
        console.log(num1);
    }
    else{
        num2 = display.innerHTML;
        console.log(num2);
    }
    if(oper === null) {
        oper = op.innerHTML;
    }
    else{
        display.inn = operate(oper, num1, num2);
        oper = op.innerHTML;
    }
}
)));

function operate(op, n1, n2) {
    if(op === "-"){
        return n1 - n2;
    }
    else if(op === "+") {
        return n1 + n2;
    }
    else if(op === "/") {
        if(n2 === 0) {
            return "Error: division by zero";
        }
        return n1 / n2;
    }
    else if(op === "*") {
        return n1 * n2;
    }
    else if(op === "Clear") {
        display.innerHTML = "0";
    }
};