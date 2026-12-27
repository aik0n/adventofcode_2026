// A position outside of the map is not a tree.
function isTree(map, row, column) {
  return row >= 0 && row < map.length && map[row][column] === "#";
}

function getTrees(map) {
  var trees = [];

  for (var row = 0; row < map.length; row++) {
    for (var column = 0; column < map[row].length; column++) {
      if (isTree(map, row, column)) {
        trees.push({ row: row, column: column });
      }
    }
  }

  return trees;
}

// text - content of the input file
function FoggyForest_02(text) {
  var map = getLines(text.trim());
  var trees = getTrees(map);
  var count = 0;

  // two trees are one side of a square, the other two corners are calculated
  for (var i = 0; i < trees.length; i++) {
    // the trees are sorted by rows, so the second tree is never above the first one
    for (var j = i + 1; j < trees.length; j++) {
      var first = trees[i];
      var second = trees[j];
      var down = second.row - first.row;
      var right = second.column - first.column;

      // each square has exactly one side that goes to the right and not up,
      // so each square is counted once
      if (right <= 0) {
        continue;
      }

      // the same side turned by 90 degrees leads to the other two corners
      if (
        isTree(map, first.row + right, first.column - down) &&
        isTree(map, second.row + right, second.column - down)
      ) {
        count += 1;
      }
    }
  }

  return count;
}

// 1862
// That's the right answer! You are one gold star closer to collecting the present supplies.
