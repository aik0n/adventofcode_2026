// The instructions are read as in part 1: getInstructions is in day_07_1.js.

// Every instruction becomes an equation with whole numbers:
// "A is at 5,7"          -> 1*A = 5,7
// "A is +5,-7 from B"    -> 1*A - 1*B = 5,-7
// "A is between B and C" -> 2*A - 1*B - 1*C = 0,0
// BigInt is used because the numbers can grow during the calculation.
function getEquation(instruction) {
  var equation = { factors: new Map(), x: 0n, y: 0n };

  if (instruction.type === "between") {
    addFactor(equation.factors, instruction.name, 2n);
    addFactor(equation.factors, instruction.first, -1n);
    addFactor(equation.factors, instruction.second, -1n);
    return equation;
  }

  addFactor(equation.factors, instruction.name, 1n);
  equation.x = BigInt(instruction.point.x);
  equation.y = BigInt(instruction.point.y);

  if (instruction.type === "from") {
    addFactor(equation.factors, instruction.first, -1n);
  }

  return equation;
}

// Locations with the factor 0 are removed from the equation.
function addFactor(factors, name, value) {
  var factor = (factors.get(name) || 0n) + value;

  if (factor === 0n) {
    factors.delete(name);
  } else {
    factors.set(name, factor);
  }
}

// Greatest common divisor
function getDivisor(a, b) {
  while (b !== 0n) {
    [a, b] = [b, a % b];
  }

  return a < 0n ? -a : a;
}

// Divides the equation by the common divisor of its numbers, so that they stay small.
function simplifyEquation(equation) {
  var divisor = getDivisor(equation.x, equation.y);

  for (var factor of equation.factors.values()) {
    divisor = getDivisor(divisor, factor);
  }

  if (divisor > 1n) {
    equation.x /= divisor;
    equation.y /= divisor;

    for (var [name, value] of equation.factors) {
      equation.factors.set(name, value / divisor);
    }
  }
}

// Combines two equations so that the location disappears. Both equations must contain it.
function removeLocation(equation, other, name) {
  var multiplier = other.factors.get(name);
  var otherMultiplier = equation.factors.get(name);
  var result = {
    factors: new Map(),
    x: equation.x * multiplier - other.x * otherMultiplier,
    y: equation.y * multiplier - other.y * otherMultiplier,
  };

  for (var [first, firstFactor] of equation.factors) {
    addFactor(result.factors, first, firstFactor * multiplier);
  }

  for (var [second, secondFactor] of other.factors) {
    addFactor(result.factors, second, -secondFactor * otherMultiplier);
  }

  simplifyEquation(result);
  return result;
}

// Removes all other locations from the equations, until one equation has only the target location.
// Returns the coordinates of the target as "x,y"
function findTarget(text, target) {
  var instructions = getInstructions(text);
  var used = []; // { name, equation }: this equation removes the location from all next equations

  for (var i = 0; i < instructions.length; i++) {
    var equation = getEquation(instructions[i]);

    // the order is important: an equation has no locations that were removed before it
    for (var j = 0; j < used.length; j++) {
      if (equation.factors.has(used[j].name)) {
        equation = removeLocation(equation, used[j].equation, used[j].name);
      }
    }

    var names = Array.from(equation.factors.keys());
    var other = names.find((name) => name !== target);

    if (other !== undefined) {
      used.push({ name: other, equation: equation });
    } else if (names.length === 1) {
      var factor = Number(equation.factors.get(target));
      return Number(equation.x) / factor + "," + Number(equation.y) / factor;
    }
  }

  throw new Error("The " + target + " cannot be found");
}

// text - content of the input file
function LavaFlows_02(text) {
  return findTarget(text, "X");
}

// 16192,19655
// That's the right answer! You are one gold star closer to collecting the present supplies.
