# Day 1: Dusty Shed

Puzzle: https://adventofcode.com/2026/day/1

## The task in short

The input is a list of ID numbers, one per line. Part 1 needs the three IDs that appear most often, part 2 the three that appear least often. The answer is the product of those three IDs.

## Approach

Both parts use the same steps:

1. Go through the list once and count how many times each ID appears. The counts are kept in an object: the key is the ID, the value is its count.
2. Take the different IDs and sort them by count. Part 1 puts the biggest count first, part 2 the smallest.
3. Multiply the first three IDs.

## Why this approach

- **An object for counting.** Finding and changing the count of an ID takes the same short time however many IDs there are. The other way, going through the whole list again for each ID, repeats the same work many times.
- **Sorting the counts.** Only the sort order differs between the two parts, so part 2 needs almost no new code. It is also possible to find the three IDs in one pass without sorting. That is a little faster in theory, but it needs more code and more comparisons that are easy to get wrong. With a few hundred different IDs the difference can't be noticed.

## Complexity (Big O)

Big O notation tells how the work grows when the input grows. Here `n` is the number of lines and `k` is the number of different IDs, so `k` is never bigger than `n`.

| Step | Time | Reason |
| --- | --- | --- |
| Counting | O(n) | each line is looked at once |
| Sorting | O(k log k) | the usual cost of sorting `k` items |
| Multiplying | O(1) | always three numbers |
| **Total** | **O(n + k log k)** | |

In the worst case all IDs are different, then `k` equals `n` and the total is O(n log n).

Memory is O(n), because the program keeps the list of lines. The counts take O(k) of it.

For comparison, counting again from the start for each different ID would take O(n * k).

## Edge cases

- **Unclear third place.** If the third and the fourth ID appear equally often, there is no single correct answer. The code stops with an error instead of choosing one of them by chance.
- **Equal counts inside the three.** This is not a problem: the order of multiplication does not change the product.
- **Fewer than three different IDs.** The code stops with an error.
- **Line endings and blank lines.** Windows and Unix line endings both work, and blank lines are skipped.
