// text - content of the input file
function FulminatingFarmland_01(text) {
  var colors = "roygbv";
  var program = text.trim();

  var position = 0; // the robot starts at a red waypoint
  var distance = 0;

  for (var i = 0; i < program.length; i++) {
    var next = colors.indexOf(program[i]);

    if (next === -1) {
      throw new Error("Unknown color: " + program[i]);
    }

    var step = next - position;

    // the color is behind the robot or under it, so it is in the next repeat of the pattern
    if (step <= 0) {
      step += colors.length;
    }

    distance += step;
    position = next;
  }

  return distance;
}

// 3697
// That's the right answer! You are one gold star closer to collecting the present supplies.
