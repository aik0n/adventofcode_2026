// Checks if a barcode can be printed by repeating a list of instructions of this length.
function canRepeat(barcode, length) {
  var instructions = [];

  for (var i = 0; i < barcode.length; i++) {
    var color = barcode[i];
    var position = i % length;

    if (color === "?") {
      continue;
    }

    // the same instruction can't print two different colors
    if (instructions[position] !== undefined && instructions[position] !== color) {
      return false;
    }

    instructions[position] = color;
  }

  return true;
}

function getShortestLength(barcode) {
  var length = 1;

  // the full barcode length always works, so the loop always stops
  while (!canRepeat(barcode, length)) {
    length += 1;
  }

  return length;
}

// text - content of the input file
function PerilousPier_01(text) {
  var barcodes = getLines(text.trim());
  var sum = 0;

  for (var i = 0; i < barcodes.length; i++) {
    var barcode = barcodes[i].trim();

    // an empty line is not a barcode
    if (barcode !== "") {
      sum += getShortestLength(barcode);
    }
  }

  return sum;
}

// 8135
// That's the right answer! You are one gold star closer to collecting the present supplies.
