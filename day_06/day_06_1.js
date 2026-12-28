function connectLights(lights, from, to) {
  if (!lights.has(from)) {
    lights.set(from, new Set());
  }

  lights.get(from).add(to);
}

// "5-7,6" -> 5 is connected to 7 and 6, 7 is connected to 5, 6 is connected to 5
// Returns a Map: light -> Set of its neighbors
function getLights(text) {
  var lights = new Map();
  var lines = getLines(text);

  for (var i = 0; i < lines.length; i++) {
    if (lines[i].trim() === "") {
      continue;
    }

    var parts = lines[i].split("-");
    var light = parseInt(parts[0]);
    var neighbors = parts[1].split(",");

    for (var j = 0; j < neighbors.length; j++) {
      var neighbor = parseInt(neighbors[j]);
      connectLights(lights, light, neighbor);
      connectLights(lights, neighbor, light);
    }
  }

  return lights;
}

// Only the four corners of the grid have two neighbors.
function getCorners(lights) {
  var corners = [];

  for (var [light, neighbors] of lights) {
    if (neighbors.size === 2) {
      corners.push(light);
    }
  }

  return corners;
}

// Returns a Map: light -> number of wires on the shortest way from the start light
function getDistances(lights, start) {
  var distances = new Map([[start, 0]]);
  var queue = [start];

  // the queue grows inside the loop
  for (var i = 0; i < queue.length; i++) {
    for (var neighbor of lights.get(queue[i])) {
      if (!distances.has(neighbor)) {
        distances.set(neighbor, distances.get(queue[i]) + 1);
        queue.push(neighbor);
      }
    }
  }

  return distances;
}

// text - content of the input file
function ObscuredAirfield_01(text) {
  var lights = getLights(text);
  var corners = getCorners(lights);
  var distances = [];

  for (var i = 0; i < corners.length; i++) {
    distances.push(getDistances(lights, corners[i]));
  }

  // only the middle light is equally far from all corners
  for (var light of lights.keys()) {
    var distance = distances[0].get(light);

    if (distances.every((d) => d.get(light) === distance)) {
      return light;
    }
  }

  throw new Error("The grid has no middle light");
}

// 246
// That's the right answer! You are one gold star closer to collecting the present supplies.
