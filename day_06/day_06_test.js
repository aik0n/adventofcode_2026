// The grid of these tests, the middle light is 9:
// 1  4  2
// 5  9  6
// 3  7  8
var testGrid = "1-4,5\n4-2,9\n2-6\n5-9,3\n9-6,7\n6-8\n3-7\n7-8\n";

// Builds the input text of a grid with the lights 1, 2, 3 and so on, row by row.
function buildTestGrid(side) {
  var lines = [];

  for (var light = 1; light <= side * side; light++) {
    if (light % side !== 0) {
      lines.push(light + "-" + (light + 1));
    }

    if (light + side <= side * side) {
      lines.push(light + "-" + (light + side));
    }
  }

  return lines.join("\n");
}

// Correct coordinates of the lights 1, 2 and 3 of testGrid, result - correct coordinates of the light 6.
function testTurn(name, first, second, third, result) {
  testEqual("part 2: " + name, findLightPosition(testGrid, [first, second, third], 6), result);
}

testEqual("part 1: 3 x 3 grid", ObscuredAirfield_01(testGrid), 9);
testEqual("part 1: 5 x 5 grid", ObscuredAirfield_01(buildTestGrid(5)), 13);
testEqual("part 1: 41 x 41 grid", ObscuredAirfield_01(buildTestGrid(41)), 841);
testEqual("part 1: IDs with gaps", ObscuredAirfield_01(testGrid.split("9").join("2026")), 2026);
testEqual("part 1: a wire listed from both sides", ObscuredAirfield_01(testGrid + "4-1\n5-1\n"), 9);
testEqual("part 1: Windows line endings", ObscuredAirfield_01(testGrid.split("\n").join("\r\n")), 9);
testEqual("part 1: no line ending at the end", ObscuredAirfield_01(testGrid.trim()), 9);
testError("part 1: an even grid has no middle", ObscuredAirfield_01, buildTestGrid(4));
testError("part 1: empty input", ObscuredAirfield_01, "");

testTurn("only moved", { x: 10, y: 20 }, { x: 12, y: 20 }, { x: 10, y: 22 }, "12,21");
testTurn("rotated once", { x: 12, y: 20 }, { x: 12, y: 22 }, { x: 10, y: 20 }, "11,22");
testTurn("rotated twice", { x: 12, y: 22 }, { x: 10, y: 22 }, { x: 12, y: 20 }, "10,21");
testTurn("rotated three times", { x: 10, y: 22 }, { x: 10, y: 20 }, { x: 12, y: 22 }, "11,20");
testTurn("flipped", { x: 12, y: 20 }, { x: 10, y: 20 }, { x: 12, y: 22 }, "10,21");
testTurn("flipped and rotated once", { x: 12, y: 22 }, { x: 12, y: 20 }, { x: 10, y: 22 }, "11,20");
testTurn("flipped and rotated twice", { x: 10, y: 22 }, { x: 12, y: 22 }, { x: 10, y: 20 }, "12,21");
testTurn("flipped and rotated three times", { x: 10, y: 20 }, { x: 10, y: 22 }, { x: 12, y: 20 }, "11,22");
testTurn("negative coordinates", { x: -1, y: -1 }, { x: 1, y: -1 }, { x: -1, y: 1 }, "1,0");
testEqual(
  "part 2: Windows line endings",
  findLightPosition(testGrid.split("\n").join("\r\n"), [{ x: 0, y: 0 }, { x: 2, y: 0 }, { x: 0, y: 2 }], 8),
  "2,2"
);
testError(
  "part 2: coordinates that do not fit",
  function (text) {
    findLightPosition(text, [{ x: 0, y: 0 }, { x: 5, y: 0 }, { x: 0, y: 5 }], 6);
  },
  testGrid
);
testError("part 2: the light 2026 is missing", ObscuredAirfield_02, testGrid);
