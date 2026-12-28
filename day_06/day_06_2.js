// The grid is read as in part 1: getLights, getCorners and getDistances are in day_06_1.js.

// Returns a Map: light -> { x, y } in the grid before it is turned
function getGridPositions(lights) {
  var corners = getCorners(lights);
  var fromFirst = getDistances(lights, corners[0]);
  var others = corners.slice(1);

  // the opposite corner is farther away than the two corners on the same sides
  others.sort((a, b) => fromFirst.get(a) - fromFirst.get(b));

  var fromSecond = getDistances(lights, others[0]);
  var side = fromFirst.get(others[0]); // wires on one side of the grid
  var positions = new Map();

  // the first corner is at 0,0 and the second corner is at side,0, so
  // fromFirst = x + y
  // fromSecond = side - x + y
  for (var light of lights.keys()) {
    var first = fromFirst.get(light);
    var second = fromSecond.get(light);
    positions.set(light, { x: (first - second + side) / 2, y: (first + second - side) / 2 });
  }

  return positions;
}

// Turns the grid around the point 0,0. There are 8 ways: 4 rotations, each with or without a flip.
function turnPosition(position, way) {
  var x = position.x;
  var y = position.y;

  if (way >= 4) {
    x = -x;
  }

  for (var i = 0; i < way % 4; i++) {
    [x, y] = [-y, x];
  }

  return { x: x, y: y };
}

// knownPositions - correct coordinates of the lights 1, 2 and 3, in this order
// Returns the correct coordinates of the light as "x,y"
function findLightPosition(text, knownPositions, light) {
  var positions = getGridPositions(getLights(text));

  if (!positions.has(light)) {
    throw new Error("There is no light " + light);
  }

  for (var way = 0; way < 8; way++) {
    // after the turn the grid is moved so that the light 1 is at its place
    var first = turnPosition(positions.get(1), way);
    var moveX = knownPositions[0].x - first.x;
    var moveY = knownPositions[0].y - first.y;
    var isCorrect = true;

    for (var i = 1; i < knownPositions.length; i++) {
      var known = turnPosition(positions.get(i + 1), way);

      if (known.x + moveX !== knownPositions[i].x || known.y + moveY !== knownPositions[i].y) {
        isCorrect = false;
      }
    }

    if (isCorrect) {
      var result = turnPosition(positions.get(light), way);
      return result.x + moveX + "," + (result.y + moveY);
    }
  }

  throw new Error("The lights 1, 2 and 3 do not fit");
}

// text - content of the input file
function ObscuredAirfield_02(text) {
  var knownPositions = [
    { x: 47, y: 30 },
    { x: 29, y: 59 },
    { x: 56, y: 35 },
  ];

  return findLightPosition(text, knownPositions, 2026);
}

// 46,38
// That's the right answer! You are one gold star closer to collecting the present supplies.
