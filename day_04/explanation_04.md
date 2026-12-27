# Day 4: Perilous Pier

Puzzle: https://adventofcode.com/2026/day/4

## The task in short

A barcode is a line of colors, and some of them are illegible (`?`). A printer gets a list of instructions, one color each, and repeats this list until the barcode has the needed length. The last repeat can be cut off. An illegible color can be printed as any color. We need the shortest list of instructions for a barcode.

In part 1 each line is a separate barcode, and the answer is the sum of the shortest lengths. In part 2 all lines together are one long barcode, and the answer is its shortest length.

## Approach

### Part 1

1. For each barcode try the lengths 1, 2, 3 and so on.
2. With a list of `length` instructions, the color at position `i` is printed by the instruction number `i % length`. The operator `%` gives the remainder of a division, so the numbers start again from 0 after each repeat.
3. Go through the barcode and remember which color each instruction has to print. Skip the illegible colors.
4. If one instruction needs two different colors, this length does not work, so try the next one.
5. The first length without such a conflict is the shortest one. Add it to the sum.

### Part 2

1. Remove all line breaks to get one barcode.
2. Collect the known colors with their positions.
3. Search for the shortest length in the same way as in part 1, but look only at the known colors.

## Why this approach

- **Trying lengths from the shortest one.** The first length that works is the answer, so there is no need to compare results. The search always stops, because a list as long as the barcode itself always works.
- **Checking for conflicts instead of building instructions.** The puzzle asks only for the length. Trying all possible color lists would take far too long, because there are six choices for each instruction.
- **Every length, not only divisors of the barcode length.** The last repeat can be cut off, so a length of 3 is fine for a barcode of 7 colors.
- **No faster algorithm for repeated text.** There are well-known algorithms that find the shortest repeat in one pass, but they need all characters to be known. They compare characters with each other, and with `?` this breaks: `r` fits `?` and `?` fits `o`, but `r` does not fit `o`.
- **A list of known colors in part 2.** The long barcode is checked many times. Collecting the known colors once means that the illegible ones are not looked at again for every length. In part 1 the barcodes are too short for this to matter.

## Complexity (Big O)

Big O notation tells how the work grows when the input grows. Here `n` is the number of all colors in the input, `m` is the length of the longest barcode in part 1, `k` is the number of known colors in part 2, and `p` is the answer of part 2.

| Step | Time | Reason |
| --- | --- | --- |
| Part 1: one length of one barcode | O(m) | each color is looked at once at most |
| Part 1: one barcode | O(m²) | up to `m` lengths are tried |
| **Part 1 in total** | **O(n * m)** | all barcodes together have `n` colors, and each color is looked at once for each of up to `m` lengths |
| Part 2: joining lines, known colors | O(n) | each color is looked at once |
| Part 2: one length | O(k) | each known color is looked at once at most |
| **Part 2 in total** | **O(n + p * k)** | `p` lengths are tried, at most O(n²), when nothing repeats |

In practice part 2 is much faster than this limit, because most wrong lengths have a conflict after only a few colors, and the check stops there.

Memory is O(n) in both parts for the input itself. Part 1 also keeps up to `m` instructions, part 2 keeps `k` known colors and up to `p` instructions.

## Edge cases

- **Only illegible colors.** Any single instruction works, so the length is 1, not 0.
- **Conflict through an illegible color.** Neighbors can fit an illegible color and still not fit each other. Colors are compared by instruction, so this is found.
- **Nothing repeats.** The answer is the full length of the barcode.
- **Cut off repeats.** The barcode length does not have to be a multiple of the answer.
- **Repeats over the end of a line in part 2.** Lines are joined before the search, so the line ends do not matter.
- **Line endings and empty input.** Windows and Unix line endings work, empty lines are ignored, and an empty file gives 0.
