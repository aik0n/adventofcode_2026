# Day 2: Fulminating Farmland

Puzzle: https://adventofcode.com/2026/day/2

## The task in short

Six colors repeat in a fixed order along an endless line, and a robot starts at the first color. The input is one long line of letters, each letter is the color to go to next. The robot always goes forward, to the nearest place of that color, and never stays where it is.

Part 1 needs the total distance. In part 2 the letters may be put in another order: before each move the robot gets the color, out of those still left, that takes it the furthest. The answer is the total distance again.

## Approach

The line never ends, but only the place inside the six colors matters. So the position is a number from 0 to 5, and the program does not build the line.

### Part 1

1. Find the number of the next color.
2. Subtract the current position from it. If the result is zero or less, the color is in the next repeat of the pattern, so add 6. Every step is then between 1 and 6.
3. Add the step to the total and move the position.

### Part 2

1. Count how many letters of each color there are.
2. The furthest color is always the robot's own color, 6 away. The second furthest is the one just behind it, 5 away, and so on. So start with the own color and go backwards until there is a color with letters left.
3. Take one letter of that color away, add the step to the total and move the position. Repeat this for all letters.

## Why this approach

- **A number instead of the line.** Building the line and searching in it gives the same answer, but the line has to be up to six times longer than the input. Subtracting two numbers is simpler and needs no extra memory.
- **Counts instead of the list of letters.** Letters of the same color are all alike, so only their number matters. Searching the remaining letters before every move and removing one of them repeats almost the same work each time.
- **Taking the best color at each step.** This is called a greedy algorithm. Here the task itself gives this rule, so there is no need to try different orders and compare them.

## Complexity (Big O)

Big O notation tells how the work grows when the input grows. Here `n` is the number of letters in the input. The number of colors is always 6, so it does not grow.

| Step | Time | Reason |
| --- | --- | --- |
| Part 1: all moves | O(n) | each letter is looked at once, one move is a few simple operations |
| Part 2: counting | O(n) | each letter is looked at once |
| Part 2: all moves | O(n) | one move per letter, with at most 5 colors to skip |
| **Total for each part** | **O(n)** | |

Memory is O(n) for the text of the input itself. Everything else is O(1): a few numbers in part 1, and six counts more in part 2.

For comparison, searching through all remaining letters before every move in part 2 would take O(n * n).

## Edge cases

- **Same color again.** The step is 6, not 0, because the robot always moves.
- **Color behind the robot.** The step goes into the next repeat of the pattern.
- **Missing colors.** Some colors may not be in the input at all, also the start color. Part 2 skips them.
- **Unknown letter.** The code stops with an error instead of counting a wrong distance.
- **Line ending and empty input.** A Windows or Unix line ending after the letters is ignored. With no letters the distance is 0.
