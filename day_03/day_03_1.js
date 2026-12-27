// text - content of the input file
function FoggyForest_01(text) {
  var map = getLines(text.trim());
  var count = 0;

  // each square is counted once, by its top left corner
  for (var row = 0; row < map.length; row++) {
    for (var column = 0; column < map[row].length; column++) {
      if (map[row][column] !== "#") {
        continue;
      }

      // size - distance between the corners
      for (var size = 1; row + size < map.length && column + size < map[row].length; size++) {
        if (
          map[row][column + size] === "#" &&
          map[row + size][column] === "#" &&
          map[row + size][column + size] === "#"
        ) {
          count += 1;
        }
      }
    }
  }

  return count;
}

// 349
// That's the right answer! You are one gold star closer to collecting the present supplies.
