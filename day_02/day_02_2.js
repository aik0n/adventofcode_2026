// text - content of the input file
function FulminatingFarmland_02(text) {
  var colors = "roygbv";
  var program = text.trim();

  // how many instructions of each color are left
  var counts = [0, 0, 0, 0, 0, 0];
  for (var i = 0; i < program.length; i++) {
    var color = colors.indexOf(program[i]);

    if (color === -1) {
      throw new Error("Unknown color: " + program[i]);
    }

    counts[color] += 1;
  }

  var position = 0; // the robot starts at a red waypoint
  var distance = 0;

  for (var i = 0; i < program.length; i++) {
    // the same color is the furthest one, then the color just behind the robot, and so on
    var next = position;
    var step = colors.length;

    while (counts[next] === 0) {
      next = (next + colors.length - 1) % colors.length;
      step -= 1;
    }

    counts[next] -= 1;
    distance += step;
    position = next;
  }

  return distance;
}

// 6109
// That's the right answer! You are one gold star closer to collecting the present supplies.
