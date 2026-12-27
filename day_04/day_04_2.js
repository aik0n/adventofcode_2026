// Illegible colors fit any instruction, so only the known ones are needed.
function getKnownColors(barcode) {
  var colors = [];

  for (var i = 0; i < barcode.length; i++) {
    if (barcode[i] !== "?") {
      colors.push({ position: i, color: barcode[i] });
    }
  }

  return colors;
}

// Checks if a list of instructions of this length can print all known colors.
function canPrint(colors, length) {
  var instructions = [];

  for (var i = 0; i < colors.length; i++) {
    var index = colors[i].position % length;

    if (instructions[index] === undefined) {
      instructions[index] = colors[i].color;
    } else if (instructions[index] !== colors[i].color) {
      // the same instruction can't print two different colors
      return false;
    }
  }

  return true;
}

// text - content of the input file
function PerilousPier_02(text) {
  // all lines together are one barcode
  var barcode = text.replace(/\s/g, "");

  if (barcode === "") {
    return 0;
  }

  var colors = getKnownColors(barcode);
  var length = 1;

  // the full barcode length always works, so the loop always stops
  while (!canPrint(colors, length)) {
    length += 1;
  }

  return length;
}

// 1782
// That's the right answer! You are one gold star closer to collecting the present supplies.
