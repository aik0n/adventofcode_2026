testEqual("part 1: three most common IDs", DustyShed_01("9\n2\n3\n2\n5\n3\n5\n2\n"), 30);
testEqual("part 1: equal counts inside the top three", DustyShed_01("2\n3\n5\n5\n3\n2\n7"), 30);
testEqual("part 1: exactly three different IDs", DustyShed_01("2\n3\n5"), 30);
testEqual("part 1: IDs of different length", DustyShed_01("100\n9\n9\n10\n10\n11\n11"), 990);
testEqual("part 1: Windows line endings", DustyShed_01("2\r\n2\r\n3\r\n3\r\n5\r\n5\r\n7\r\n"), 30);
testError("part 1: third place is not clear", DustyShed_01, "2\n2\n3\n3\n5\n7");
testError("part 1: fewer than three different IDs", DustyShed_01, "2\n2\n3");
testError("part 1: empty input", DustyShed_01, "");

testEqual("part 2: three least common IDs", DustyShed_02("7\n7\n7\n2\n3\n3\n5\n5"), 30);
testEqual("part 2: exactly three different IDs", DustyShed_02("2\n2\n3\n5"), 30);
testEqual("part 2: Windows line endings", DustyShed_02("7\r\n7\r\n2\r\n3\r\n5\r\n"), 30);
testError("part 2: third place is not clear", DustyShed_02, "2\n3\n3\n5\n5\n7\n7");
testError("part 2: fewer than three different IDs", DustyShed_02, "2\n2\n3");
testError("part 2: empty input", DustyShed_02, "");
