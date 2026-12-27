// The buttons work as in part 1: getButtons and pressButton are in day_05_1.js.

// text - content of the input file
function RhythmicFactory_02(text) {
  var maxValue = 9999; // the screen has four digits
  var buttons = getButtons(text);
  var reached = new Set([0]);
  var queue = [0]; // reached numbers, all buttons are tried for each of them
  var sum = 0;

  // the queue grows inside the loop and ends when there are no new numbers
  for (var i = 0; i < queue.length; i++) {
    for (var j = 0; j < buttons.length; j++) {
      var value = pressButton(queue[i], buttons[j]);

      // a button does nothing when the new value does not fit on the screen
      if (value > maxValue || reached.has(value)) {
        continue;
      }

      reached.add(value);
      queue.push(value);
      sum += value;
    }
  }

  return sum;
}

// 39690633
// That's the right answer! You are one gold star closer to collecting the present supplies.
