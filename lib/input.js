const fs = require("fs");
const path = require("path");

// Unix line endings, no BOM, no trailing line breaks.
// Leading spaces and blank lines inside the text are kept: they can matter.
function normalize(text) {
  return text
    .replace(/^\uFEFF/, "")
    .replace(/\r\n?/g, "\n")
    .replace(/\n+$/, "");
}

// Pass __dirname as the folder, so a solution runs from any directory.
function readText(folder, fileName = "input.txt") {
  const file = path.join(folder, fileName);

  if (!fs.existsSync(file)) {
    throw new Error(
      `${file} not found. Puzzle inputs are not stored in the repository, see README.md.`
    );
  }

  return normalize(fs.readFileSync(file, "utf-8"));
}

function hasInput(folder, fileName = "input.txt") {
  return fs.existsSync(path.join(folder, fileName));
}

function toLines(text) {
  const normalized = normalize(text);
  return normalized === "" ? [] : normalized.split("\n");
}

// Groups of lines separated by one or more blank lines.
function toBlocks(text) {
  const blocks = [];
  let current = [];

  for (const line of toLines(text)) {
    if (line.trim() !== "") {
      current.push(line);
    } else if (current.length > 0) {
      blocks.push(current);
      current = [];
    }
  }

  if (current.length > 0) {
    blocks.push(current);
  }

  return blocks;
}

// grid[row][column]
function toGrid(text) {
  return toLines(text).map((line) => line.split(""));
}

// A minus sign right after a digit is a separator, so "3-5" gives 3 and 5.
function toNumbers(text) {
  return (text.match(/(?<!\d)-?\d+/g) || []).map((item) => {
    const number = Number(item);

    if (!Number.isSafeInteger(number)) {
      throw new Error(`${item} is too big for Number, use BigInt.`);
    }

    return number;
  });
}

module.exports = { readText, hasInput, toLines, toBlocks, toGrid, toNumbers };
