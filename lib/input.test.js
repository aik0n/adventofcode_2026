const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const os = require("os");
const path = require("path");
const {
  readText,
  hasInput,
  toLines,
  toBlocks,
  toGrid,
  toNumbers,
} = require("./input");

test("toLines handles Windows and Unix line endings the same way", () => {
  assert.deepEqual(toLines("a\r\nb\r\n"), ["a", "b"]);
  assert.deepEqual(toLines("a\nb\n"), ["a", "b"]);
});

test("toLines keeps leading spaces and inner blank lines", () => {
  assert.deepEqual(toLines("  a\n\nb"), ["  a", "", "b"]);
});

test("toLines returns no lines for an empty text", () => {
  assert.deepEqual(toLines(""), []);
  assert.deepEqual(toLines("\r\n"), []);
});

test("toBlocks splits on one or more blank lines", () => {
  assert.deepEqual(toBlocks("a\nb\r\n\r\n\nc\n"), [["a", "b"], ["c"]]);
  assert.deepEqual(toBlocks(""), []);
});

test("toGrid is addressed by row and column", () => {
  const grid = toGrid("ab\r\ncd\r\n");
  assert.equal(grid[1][0], "c");
  assert.equal(grid[0].length, 2);
});

test("toNumbers reads negative numbers and ranges", () => {
  assert.deepEqual(toNumbers("x=-3, y=14"), [-3, 14]);
  assert.deepEqual(toNumbers("3-5"), [3, 5]);
  assert.deepEqual(toNumbers("none"), []);
});

test("toNumbers refuses numbers that would lose precision", () => {
  assert.throws(() => toNumbers("9007199254740993"), /BigInt/);
});

test("readText reads from the given folder and reports a missing file", (t) => {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), "aoc-"));
  t.after(() => fs.rmSync(folder, { recursive: true }));
  fs.writeFileSync(path.join(folder, "input.txt"), "\uFEFF1\r\n2\r\n");

  assert.equal(readText(folder), "1\n2");
  assert.equal(hasInput(folder), true);
  assert.equal(hasInput(folder, "other.txt"), false);
  assert.throws(() => readText(folder, "other.txt"), /not found/);
});
