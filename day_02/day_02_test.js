testEqual("part 1: next color", FulminatingFarmland_01("o"), 1);
testEqual("part 1: same color is a full circle", FulminatingFarmland_01("r"), 6);
testEqual("part 1: from the last color to the first", FulminatingFarmland_01("vr"), 6);
testEqual("part 1: color behind the robot", FulminatingFarmland_01("go"), 7);
testEqual("part 1: repeated color", FulminatingFarmland_01("yy"), 8);
testEqual("part 1: Windows line ending", FulminatingFarmland_01("go\r\n"), 7);
testEqual("part 1: empty program", FulminatingFarmland_01(""), 0);
testError("part 1: unknown color", FulminatingFarmland_01, "rxo");

testEqual("part 2: only the start color", FulminatingFarmland_02("rrr"), 18);
testEqual("part 2: no start color", FulminatingFarmland_02("ooo"), 13);
testEqual("part 2: missing colors are skipped", FulminatingFarmland_02("gv"), 9);
testEqual("part 2: order of the program is not important", FulminatingFarmland_02("vg"), 9);
testEqual("part 2: each color once", FulminatingFarmland_02("ygvrbo"), 31);
testEqual("part 2: Windows line ending", FulminatingFarmland_02("gv\r\n"), 9);
testEqual("part 2: empty program", FulminatingFarmland_02(""), 0);
testError("part 2: unknown color", FulminatingFarmland_02, "rxo");
