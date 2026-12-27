// Small test helpers. The results are shown in the list with id="tests".

function addTestResult(name, isPassed, details) {
  var item = document.createElement("li");

  if (isPassed) {
    item.textContent = "OK: " + name;
  } else {
    item.textContent = "FAILED: " + name + " - " + details;
    item.style.color = "red";
  }

  document.getElementById("tests").appendChild(item);
}

function testEqual(name, actual, expected) {
  addTestResult(name, actual === expected, "expected " + expected + ", got " + actual);
}

// Passes when the solution stops with an error for this text.
function testError(name, solution, text) {
  var isPassed = false;

  try {
    solution(text);
  } catch (error) {
    isPassed = true;
  }

  addTestResult(name, isPassed, "expected an error");
}
