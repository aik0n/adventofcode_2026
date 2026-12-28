# Day 7: Lava Flows

Puzzle: https://adventofcode.com/2026/day/7

## The task in short

The input is a list of instructions about named locations. There are three types:

- the location has its own coordinates
- the location is a known number of steps away from another location
- the location is exactly halfway between two other locations

In part 1 we need the coordinates of the location SHOVEL, in part 2 those of the location X.

## Approach

### Part 1

1. Read each line into an instruction with its type, its name and the locations it needs.
2. Go through all instructions. If the locations that an instruction needs are already known, calculate its location and save it in a `Map`.
3. Repeat step 2 until a pass finds nothing new.
4. Take SHOVEL from the `Map`.

### Part 2

No instruction describes X itself. X is only mentioned in the instruction of another location, and that location is not known either. So the instructions have to be solved together, as a system of equations.

1. Turn each instruction into an equation with whole numbers:
   - `A` has the coordinates 5,7: `A = 5,7`
   - `A` is 5,-7 away from `B`: `A - B = 5,-7`
   - `A` is halfway between `B` and `C`: `2A - B - C = 0,0`
2. Take the equations one by one. First remove from the new equation all locations that were already handled, by combining it with the saved equations.
3. If a location other than X is left, save the equation. From now on it removes this location from all next equations.
4. If only X is left, for example `4X = 40,80`, divide and get the answer: `10,20`.

This method is called Gaussian elimination. The coordinates `x` and `y` have the same factors, so one equation holds both of them.

## Why this approach

- **Repeated passes in part 1.** A recursive function could start at SHOVEL and ask for each needed location. Some locations have more than one instruction, and not all of them can be used, so it would need extra rules for dead ends and circles. Repeated passes need no such rules: an instruction that cannot be used yet is just skipped.
- **Equations in part 2.** The first idea was to also use the instructions backwards, for example to find `B` when `A` and the steps between them are known. It finds 64 more locations in the real input, but not X. The instructions around X depend on each other, so no single one of them can be solved alone.
- **X is removed last.** The code never chooses X as the location to remove. So the first equation with a single location left is already the answer, and the other locations do not have to be calculated.
- **`BigInt` instead of normal numbers.** Halfway points need a division by 2, and many divisions in a row can cause rounding errors. With whole numbers the only division that can leave a remainder is at the very end. `BigInt` is a whole number without a size limit, so the result stays exact even if the numbers grow. After each step the equation is divided by the common divisor of its numbers to keep them small.

## Complexity (Big O)

Big O notation tells how the work grows when the input grows. Here `n` is the number of instructions.

| Part | Time | Reason |
| --- | --- | --- |
| Part 1 | O(n²) | one pass checks `n` instructions, and in the worst case each pass finds only one new location |
| Part 2 | O(n³) | each of the `n` equations is combined with up to `n` saved ones, and each equation can have up to about `n` locations |

These are the worst cases. The real input is much easier: part 1 needs 14 passes for 794 instructions, and in part 2 no equation has more than 9 locations after the removal. Both parts together take less than 20 milliseconds.

Memory is O(n) in part 1, for the instructions and the locations. In part 2 it is O(n²) in the worst case, because each saved equation can have many locations. For the real input it is close to O(n).

## Edge cases

- **Several instructions for one location.** The first one that can be used gives the coordinates in part 1. In part 2 all of them are used as equations.
- **Unknown locations.** Many locations in the input can never be found. They are skipped in part 1, and in part 2 their equations do not disturb the others.
- **Instructions in a circle.** Part 1 cannot loop forever, because it stops after a pass without a new location.
- **The same information twice.** After the removal nothing is left of such an equation, and it is skipped.
- **Coordinates that are not whole numbers.** Halfway can be at `.5`. Both parts return such a result correctly.
- **SHOVEL or X cannot be found.** The solution stops with an error and does not show a wrong answer, also for an empty file.
- **Line endings.** Windows and Unix line endings both work, and an empty line at the end is skipped.
