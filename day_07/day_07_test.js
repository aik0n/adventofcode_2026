// K = 14,28 and SHOVEL = 12,24, the instructions are not in the order of solving.
var testInstructions =
  "SHOVEL is between K and L\nK is +4,+8 from M\nL is at 10,20\nM is at 10,20\nQ is between R and S\n";

testEqual("part 1: all types of instructions", LavaFlows_01(testInstructions), "12,24");
testEqual("part 1: SHOVEL has its own coordinates", LavaFlows_01("SHOVEL is at 7,9"), "7,9");
testEqual("part 1: negative numbers", LavaFlows_01("SHOVEL is -9,+0 from A\nA is at -1,-5"), "-10,-5");
testEqual("part 1: +0,-0", LavaFlows_01("SHOVEL is +0,-0 from A\nA is at 3,4"), "3,4");
testEqual("part 1: halfway is not a whole number", LavaFlows_01("A is at 1,2\nB is at 2,4\nSHOVEL is between A and B"), "1.5,3");
testEqual(
  "part 1: the first of two instructions cannot be used",
  LavaFlows_01("SHOVEL is between A and B\nSHOVEL is +1,+1 from C\nC is at 5,5\nA is at 1,1"),
  "6,6"
);
testEqual(
  "part 1: instructions in a circle",
  LavaFlows_01("A is +1,+1 from B\nB is -1,-1 from A\nSHOVEL is +2,+2 from B\nA is at 5,5\nB is at 4,4"),
  "6,6"
);
testEqual("part 1: Windows line endings", LavaFlows_01(testInstructions.split("\n").join("\r\n")), "12,24");
testEqual("part 1: no line ending at the end", LavaFlows_01(testInstructions.trim()), "12,24");
testError("part 1: SHOVEL depends on an unknown location", LavaFlows_01, "SHOVEL is +1,+1 from A");
testError("part 1: empty input", LavaFlows_01, "");

testEqual("part 2: X has its own coordinates", LavaFlows_02("X is at 7,9"), "7,9");
testEqual("part 2: backwards from another location", LavaFlows_02("A is +3,-4 from X\nA is at 10,10"), "7,14");
testEqual("part 2: backwards from halfway", LavaFlows_02("A is between X and B\nA is at 5,5\nB is at 2,9"), "8,1");
testEqual("part 2: two unknown locations", LavaFlows_02("A is between X and B\nB is +4,+6 from X\nA is at 10,10"), "8,7");
testEqual(
  "part 2: three unknown locations in a circle",
  LavaFlows_02("A is between X and B\nB is between A and C\nC is between X and D\nD is at 80,40\nC is +30,+60 from A"),
  "-10,-140"
);
testEqual("part 2: the same instruction twice", LavaFlows_02("A is +1,+1 from X\nA is +1,+1 from X\nA is at 3,3"), "2,2");
testEqual("part 2: instructions that are not needed", LavaFlows_02("Q is between R and S\nX is +1,+1 from A\nA is at 3,3"), "4,4");
testEqual("part 2: X is not a whole number", LavaFlows_02("A is at 1,2\nB is at 2,4\nX is between A and B"), "1.5,3");
testEqual("part 2: halfway between a location and itself", LavaFlows_02("X is between A and A\nA is at 3,4"), "3,4");
testEqual("part 2: the same way finds SHOVEL", findTarget(testInstructions, "SHOVEL"), "12,24");
testEqual("part 2: Windows line endings", LavaFlows_02("A is +3,-4 from X\r\nA is at 10,10\r\n"), "7,14");
testError("part 2: not enough instructions", LavaFlows_02, "A is between X and B\nA is at 5,5");
testError("part 2: there is no X", LavaFlows_02, "A is at 5,5");
testError("part 2: empty input", LavaFlows_02, "");
