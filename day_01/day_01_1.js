// text - content of the input file
function DustyShed_01(text) {
  var lines = getLines(text).filter((line) => line.trim() !== "");

  // how many times each ID appears
  var map = {};
  for (var i = 0; i < lines.length; i++) {
    var id = lines[i].trim();

    if (map.hasOwnProperty(id)) {
      map[id] += 1;
    } else {
      map[id] = 1;
    }
  }

  // most common IDs go first
  var ids = Object.keys(map);
  ids.sort((a, b) => map[b] - map[a]);

  if (ids.length < 3) {
    throw new Error("At least three different IDs are needed");
  }

  // the third and the fourth ID appear equally often, so the choice is not clear
  if (ids.length > 3 && map[ids[2]] === map[ids[3]]) {
    throw new Error("The three most common IDs are not clear");
  }

  return parseInt(ids[0]) * parseInt(ids[1]) * parseInt(ids[2]);
}

// 43206436
// That's the right answer! You are one gold star closer to collecting the present supplies.
