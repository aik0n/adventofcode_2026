# Day 6: Obscured Airfield

Puzzle: https://adventofcode.com/2026/day/6

## The task in short

Lights form a square grid, and wires connect each light to its direct neighbors. The input only lists which lights are connected, not where they are.

In part 1 we need the light in the exact middle of the grid. In part 2 the correct coordinates of the lights 1, 2 and 3 are known. The grid has to be rotated, flipped and moved to fit them, and then we need the coordinates of the light 2026.

## Approach

### Part 1

1. Read the wires into a `Map`: each light has a `Set` of its neighbors. Every wire is added in both directions.
2. Find the four corners. They are the only lights with two neighbors.
3. From each corner, count the smallest number of wires to every light.
4. The middle light is the only light that is equally far from all four corners.

The counting in step 3 is a breadth-first search: first all lights that are one wire away, then all that are two wires away, and so on.

### Part 2

1. Choose one corner as the point 0,0. The opposite corner is the farthest one, so any of the two other corners is on the same side as the first one.
2. Count the wires from these two corners to every light. In a grid the number of wires is the number of steps to the side plus the number of steps down. With `side` as the number of wires on one side of the grid:
   - distance from the first corner = `x + y`
   - distance from the second corner = `side - x + y`
3. From these two distances calculate `x` and `y` of each light.
4. There are 8 ways to turn a square grid: 4 rotations, each with or without a flip. For each of them, move the grid so that the light 1 is at its place, and check if the lights 2 and 3 are at their places too.
5. Turn and move the light 2026 in the way that fits.

## Why this approach

- **Distances instead of building the grid.** The grid could also be built light by light, starting in a corner and looking for common neighbors. That needs special rules for edges and corners. Counting distances is one simple function, and it works for both parts.
- **All four corners in part 1.** Two opposite corners are not enough, because all lights on the diagonal between the other two corners are equally far from them.
- **Breadth-first search.** All wires count as one step, so the first time a light is reached is also the shortest way to it. A search for wires of different lengths would be more complex without any use here.
- **Trying all 8 ways.** The correct way could be calculated from the three known lights, but 8 checks take almost no time and are easier to read and to test.

## Complexity (Big O)

Big O notation tells how the work grows when the input grows. Here `n` is the number of lights.

| Part | Time | Reason |
| --- | --- | --- |
| Part 1 | O(n) | each light has at most 4 wires, and each of the 4 searches visits every light once |
| Part 2 | O(n) | 2 searches, one calculation for each light, and 8 ways with 3 known lights to check |

Memory is O(n) in both parts, for the neighbors, the distances and the positions.

## Edge cases

- **IDs with gaps.** The IDs are not numbered one after another: the largest ID is greater than the number of lights. So the lights are kept in a `Map`, and nothing depends on the order of the IDs.
- **A light without its own line.** Some lights appear only in the lists of other lights. Adding every wire in both directions covers this.
- **A wire listed from both sides.** The `Set` keeps each neighbor once, so the corners are still found correctly.
- **A grid without a middle.** A grid with an even side has no middle light. The solution stops with an error, also for an empty file.
- **Flipped grid.** The first corner can be any of the four, so the calculated grid can be a mirror image. The flips are among the 8 ways.
- **Coordinates that do not fit, or a missing light 2026.** Part 2 stops with an error and does not show a wrong answer.
- **Line endings.** Windows and Unix line endings both work, and an empty line at the end is skipped.
