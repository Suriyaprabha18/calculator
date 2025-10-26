function calculate(operator) {
  let num1 = parseFloat(document.getElementById("num1").value);
  let num2 = parseFloat(document.getElementById("num2").value);
  let result = 0;

  if (isNaN(num1) || isNaN(num2)) {
    document.getElementById("result").textContent = "Enter both numbers!";
    return;
  }

  switch (operator) {
    case '+': result = num1 + num2; break;
    case '-': result = num1 - num2; break;
    case '*': result = num1 * num2; break;
    case '/': 
      result = num2 !== 0 ? num1 / num2 : "Cannot divide by 0";
      break;
  }

  document.getElementById("result").textContent = result;
}

function square() {
  let num = parseFloat(document.getElementById("num1").value);
  if (isNaN(num)) {
    document.getElementById("result").textContent = "Enter number in first box!";
    return;
  }
  document.getElementById("result").textContent = num ** 2;
}

function cube() {
  let num = parseFloat(document.getElementById("num1").value);
  if (isNaN(num)) {
    document.getElementById("result").textContent = "Enter number in first box!";
    return;
  }
  document.getElementById("result").textContent = num ** 3;
}

function clearFields() {
  document.getElementById("num1").value = "";
  document.getElementById("num2").value = "";
  document.getElementById("result").textContent = 0;
}
