# Day 3: Foggy Forest

Puzzle: https://adventofcode.com/2026/day/3

## The task in short

The input is a map where each position is a tree or empty ground. The answer is the number of squares that have a tree in each of the four corners. What is inside the square or on its sides is not important.

In part 1 the sides of a square go only along the rows and columns. In part 2 a square can also be rotated by any angle.

## Approach

### Part 1

1. Go through the map and take each tree as the top left corner of a square.
2. Try every size that still fits into the map. The size gives the positions of the other three corners.
3. If all three are trees, add 1. A square has only one top left corner, so it is counted once.

### Part 2

1. Collect the positions of all trees into a list.
2. Take each pair of trees as one side of a square. The side is described by two numbers: how far it goes `down` and how far it goes `right`.
3. Turn this side by 90 degrees: the new side goes `right` positions down and `down` positions to the left. Adding it to both trees gives the other two corners.
4. If both corners are trees, add 1.

A square has four sides, so it could be found four times. When we walk around the square clockwise, exactly one of its sides goes to the right and not up. Only pairs with this direction are used, so each square is counted once.

## Why this approach

- **Calculating the corners instead of searching for them.** Checking every group of four trees also works, but the number of such groups is huge. One corner and a size in part 1, or one side in part 2, already define the whole square, so only a quick look at the map is left.
- **Pairs of trees instead of sizes and angles in part 2.** Two trees already give both the size and the rotation. There is no need to calculate angles, and all numbers stay whole, so there are no rounding errors.
- **One direction instead of dividing by 4.** Counting every square four times and dividing at the end gives the same answer, but does more work.
- **Separate solution for part 1.** Part 2 could be limited to sides without rotation, but the loop over sizes is easier to read and faster.

## Complexity (Big O)

Big O notation tells how the work grows when the input grows. Here `n` is the length of the map side (the map is a square), and `t` is the number of trees. There are at most `n * n` trees.

| Step | Time | Reason |
| --- | --- | --- |
| Part 1: looking for trees | O(n²) | each position is looked at once |
| Part 1: trying the sizes | O(t * n) | up to `n` sizes for each tree, one size is three quick checks |
| **Part 1 in total** | **O(n² + t * n)** | at most O(n³), when the whole map is trees |
| Part 2: list of trees | O(n²) | each position is looked at once |
| Part 2: all pairs | O(t²) | each tree is paired with all trees after it, one pair is two quick checks |
| **Part 2 in total** | **O(n² + t²)** | at most O(n⁴), when the whole map is trees |

Memory is O(n²) for the map itself. Part 1 needs only a few numbers more, part 2 also keeps the list of trees, O(t).

For comparison, checking every group of four trees would take O(t⁴).

## Edge cases

- **Corners outside of the map.** In part 2 a calculated corner can be outside of the map. Such a position is not a tree.
- **Rectangles and rhombuses.** They also have four corners, but they are not squares and are not counted.
- **Small rotations.** A square can be rotated only a little to the left or to the right. The tests check both directions.
- **Squares that share trees.** One tree can be a corner of many squares, and each square is counted.
- **Line endings and empty input.** Windows and Unix line endings work. A map without trees or an empty file gives 0.
