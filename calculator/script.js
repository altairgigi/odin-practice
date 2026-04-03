const digits = document.querySelectorAll(".digit");
const mathOperation = document.querySelectorAll(".operator-math");
const funcOperation = document.querySelectorAll(".operator-func")
const display = document.getElementById("display");
const history = document.getElementById("history");
let displayArray = ["0"];
let number1 = 0;
let number2 = 0;
let operator = null;
let isResultOnDisplay = false;

digits.forEach(dig => (
  dig.addEventListener("click", () => {
    if (!isResultOnDisplay) {
      if (displayArray[0] === "0" && displayArray.length === 1) {
        displayArray[0] = dig.innerText;
      }
      else if (displayArray[0] == "-" && displayArray[1] === "0") {
        displayArray[1] = dig.innerText;
      }
      else {
        displayArray.push(dig.innerText);
      }
      display.innerHTML = displayArray.join("");
    }
    else {
      displayArray.splice(0, displayArray.length, dig.innerText);
      display.innerHTML = displayArray.join("");
      isResultOnDisplay = false;
    }
  }
  )));


mathOperation.forEach(op => (
  op.addEventListener("click", () => {
    if (op.id === "equal") {
      console.log("equal pressed");
      if (operator !== null) {
        if (!isResultOnDisplay) {
          number2 = parseFloat(display.innerHTML);
        }
        number1 = operate(operator, number1, number2);
        display.innerHTML = number1;
        history.innerHTML = "";
        displayArray.splice(0, displayArray.length, "0");
        isResultOnDisplay = true;
      }
    }
    else {
      if (operator === null) {
        number1 = parseFloat(display.innerHTML);
        displayArray.splice(0, displayArray.length, "0");
        console.log("number1 is " + number1);
        operator = op.id;
        console.log(operator);
      }
      else {
        if (!isResultOnDisplay) {
          number2 = parseFloat(display.innerHTML);
          console.log("number2 is " + number2);
          number1 = operate(operator, number1, number2);
          display.innerHTML = number1;
          if (display.innerHTML === "ERROR") {
            console.log("error: divison by zero");
            reset();
          }
          else {
            displayArray.splice(0, displayArray.length, "0");
            number2 = 0;
            isResultOnDisplay = true;
            console.log(number1 + number2 + operator);
          }
        }
        operator = op.id;
        console.log(operator); 
      }
      history.innerHTML = `${number1} ${op.innerText}`;
      display.innerHTML = displayArray.join("");
    }
  }
  )));

funcOperation.forEach(op => (
  op.addEventListener("click", () => {
    if (op.id === "dot") {
      if (displayArray.indexOf(".") === -1) {
        displayArray.push(".");
        display.innerHTML = displayArray.join("");
      }
    }
    else if (op.id === "sign-change") {
      if (parseFloat(display.innerHTML) !== 0) {
        if (displayArray[0] === "-") {
          displayArray.shift();
        }
        else {
          displayArray.unshift("-");
        }
        display.innerHTML = displayArray.join("");
      }
    }
    else if (op.id === "back") {
      if (isResultOnDisplay) {
        reset();
        console.log("back reset");
      }
      else if (displayArray.length > 1) {
        displayArray.pop();
        display.innerHTML = displayArray.join("");
      }
      else {
        display.innerHTML = "0";
        if (displayArray[0] != 0) {
          displayArray.splice(0, 1, "0");
        }
      }
    }
    else if (op.id === "clear") {
      reset();
      console.log("clear reset");
    }
  }
  )));

function operate(op, n1, n2) {
  let result;
  if (op === "minus") {
    console.log((n1 - n2));
    result = n1 - n2;
  }
  else if (op === "plus") {
    console.log((n1 + n2));
    result = n1 + n2;
  }
  else if (op === "divide") {
    if (n2 === 0) {
      result = "ERROR";
    }
    console.log((n1 / n2));
    result = n1 / n2;
  }
  else if (op === "mult") {
    console.log((n1 * n2));
    result = n1 * n2;
  }
  return Math.round(result * 100000000) / 100000000;
};

function reset() {
  displayArray.splice(0, displayArray.length);
  display.innerHTML = displayArray.join("");
  history.innerHTML = displayArray.join("");
  number1 = 0;
  number2 = 0;
  operator = null;
  isResultOnDisplay = false;
};