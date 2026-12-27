# Day 5: Rhythmic Factory

Puzzle: https://adventofcode.com/2026/day/5

## The task in short

A screen shows the number 0. There are several buttons, and each of them changes the number in its own way: adds digits at the end, multiplies, divides and rounds down, replaces digits, converts to octal or removes the last digit.

In part 1 we need the sum of all different numbers that can be reached with at most three presses. In part 2 the number of presses is not limited, but the screen has only four digits. A press that would give a longer number does nothing.

## Approach

### Part 1

1. Split the input into buttons.
2. Start with the number 0, which is reached without any press.
3. Press every button on every number that was new after the previous press. This gives the numbers for the next press.
4. Keep all reached numbers in a `Set`. If a number is already there, skip it. If it is new, add it to the sum.
5. Stop after three presses.

### Part 2

1. Put 0 into a queue, which is a list of numbers that still have to be checked.
2. Take the next number from the queue and press every button on it.
3. Skip a result that is greater than 9999 or was reached before. Add any other result to the sum and to the end of the queue.
4. Stop when the queue has no more numbers. Then no button can give anything new.

This way of searching is called breadth-first search: first all numbers that need one press, then all that need two, and so on.

## Why this approach

- **Searching through numbers, not through button sequences.** Different sequences often lead to the same number. What a button does depends only on the number on the screen, so it is enough to check each number once. In part 2 this is necessary, because the number of possible sequences has no limit.
- **Level by level in part 1.** Each number is found with the smallest possible number of presses, so all presses that are left can still be used on it. A search that first goes deep could reach a number with the last press, mark it as done and miss the numbers after it.
- **A `Set` for reached numbers.** It checks quickly if a number is already there, while a search in an array becomes slower with every added number.
- **Numbers on the screen, text for changing digits.** Adding, replacing and removing digits is simple with text. `parseInt` turns the result back into a number and removes zeros at the beginning.
- **The same button functions in both parts.** The buttons work in the same way, only the limit of the screen is new. So part 2 checks the limit itself and uses `pressButton` from part 1.

## Complexity (Big O)

Big O notation tells how the work grows when the input grows. Here `b` is the number of buttons, `p` is the number of presses in part 1 and `v` is the number of values that fit on the screen in part 2. One press is counted as one step, because the numbers are short.

| Part | Time | Reason |
| --- | --- | --- |
| Part 1 | O(b^p), here O(b³) | each press can give up to `b` times more numbers than the previous one |
| Part 2 | O(v * b) | each of up to `v` numbers is checked once with each of `b` buttons |

Memory is O(b^p) in part 1 and O(v + b) in part 2, for the reached numbers and the list of buttons. In part 2 `v` is 10000, so with 10 buttons there are at most 100000 presses to check.

## Edge cases

- **Adding digits to 0.** The 0 is replaced, so there is no zero at the beginning.
- **Zeros after a replacement.** Replacing digits can give zeros at the beginning or only zeros. The result is still read as a normal number.
- **Replacing 0 on the start screen.** The 0 is a digit too, so it can be replaced.
- **Several digits in one button.** Buttons can add or replace more than one digit at once.
- **Removing the only digit.** The result is 0, not an empty screen.
- **The limit in part 2.** 9999 still fits, 10000 does not. The limit works for all buttons, also for octal and for replacing.
- **Buttons that go in a circle.** Reached numbers are not checked again, so the search always ends.
- **Line endings and empty input.** Only the text inside the brackets is read, so line endings do not matter. An empty file gives 0.
