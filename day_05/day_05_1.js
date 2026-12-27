// "[4] [*9] [bksp]" -> ["4", "*9", "bksp"]
function getButtons(text) {
  var buttons = [];
  var parts = text.split("[");

  // the text before the first bracket is not a button
  for (var i = 1; i < parts.length; i++) {
    buttons.push(parts[i].split("]")[0]);
  }

  return buttons;
}

// Returns the displayed value after one press of a button.
function pressButton(value, button) {
  var digits = String(value);

  if (button === "oct") {
    return parseInt(value.toString(8));
  }

  if (button === "bksp") {
    // the only digit is replaced with 0
    return digits.length > 1 ? parseInt(digits.slice(0, -1)) : 0;
  }

  if (button[0] === "*") {
    return value * parseInt(button.slice(1));
  }

  if (button[0] === "/") {
    return Math.floor(value / parseInt(button.slice(1)));
  }

  if (button.includes("->")) {
    var numbers = button.split("->");
    // parseInt removes zeros at the beginning, they can appear after a replacement
    return parseInt(digits.split(numbers[0]).join(numbers[1]));
  }

  // parseInt also removes the first 0 when the displayed value was 0
  return parseInt(digits + button);
}

// text - content of the input file
function RhythmicFactory_01(text) {
  var buttons = getButtons(text);
  var reached = new Set([0]);
  var current = [0]; // numbers that were reached first with the last press
  var sum = 0;

  for (var press = 1; press <= 3; press++) {
    var next = [];

    for (var i = 0; i < current.length; i++) {
      for (var j = 0; j < buttons.length; j++) {
        var value = pressButton(current[i], buttons[j]);

        // each number is counted only once
        if (!reached.has(value)) {
          reached.add(value);
          next.push(value);
          sum += value;
        }
      }
    }

    current = next;
  }

  return sum;
}

// 29137
// That's the right answer! You are one gold star closer to collecting the present supplies.
