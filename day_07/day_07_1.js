// "5,-7" -> { x: 5, y: -7 }
function parsePoint(text) {
  var parts = text.split(",");
  return { x: parseInt(parts[0]), y: parseInt(parts[1]) };
}

// Returns a list of instructions. There are three types:
// "A is at 5,7"          -> { name: "A", type: "at", point }
// "A is +5,-7 from B"    -> { name: "A", type: "from", point, first: "B" }
// "A is between B and C" -> { name: "A", type: "between", first: "B", second: "C" }
function getInstructions(text) {
  var instructions = [];
  var lines = getLines(text);

  for (var i = 0; i < lines.length; i++) {
    var words = lines[i].trim().split(" ");

    if (words[0] === "") {
      continue;
    }

    if (words[2] === "at") {
      instructions.push({ name: words[0], type: "at", point: parsePoint(words[3]) });
    } else if (words[2] === "between") {
      instructions.push({ name: words[0], type: "between", first: words[3], second: words[5] });
    } else {
      instructions.push({ name: words[0], type: "from", point: parsePoint(words[2]), first: words[4] });
    }
  }

  return instructions;
}

// Returns the coordinates from the instruction, or undefined when it needs a location that is not known yet.
function getLocation(instruction, locations) {
  if (instruction.type === "at") {
    return instruction.point;
  }

  var first = locations.get(instruction.first);

  if (first === undefined) {
    return undefined;
  }

  if (instruction.type === "from") {
    return { x: first.x + instruction.point.x, y: first.y + instruction.point.y };
  }

  var second = locations.get(instruction.second);

  if (second === undefined) {
    return undefined;
  }

  return { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 };
}

// Goes through the instructions again and again, until a pass finds nothing new.
// Returns a Map: name -> { x, y }, without the locations that cannot be found
function findLocations(instructions) {
  var locations = new Map();
  var isChanged = true;

  while (isChanged) {
    isChanged = false;

    for (var i = 0; i < instructions.length; i++) {
      var name = instructions[i].name;

      if (locations.has(name)) {
        continue;
      }

      var location = getLocation(instructions[i], locations);

      if (location !== undefined) {
        locations.set(name, location);
        isChanged = true;
      }
    }
  }

  return locations;
}

// text - content of the input file
function LavaFlows_01(text) {
  var shovel = findLocations(getInstructions(text)).get("SHOVEL");

  if (shovel === undefined) {
    throw new Error("The SHOVEL cannot be found");
  }

  return shovel.x + "," + shovel.y;
}

// 13254,10308
// That's the right answer! You are one gold star closer to collecting the present supplies.
