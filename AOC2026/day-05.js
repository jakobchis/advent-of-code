import { readFileSync } from "fs";

const input = readFileSync("./day-05.txt", "utf8");

function checkLength(prev, next) {
  const maxDigits = 4;
  return next.length > maxDigits ? prev : next;
}

function solve(buttons) {
  let solution = "0";

  for (const button of buttons) {
    if (button.includes("*")) {
      solution = checkLength(
        solution,
        `${Number(solution) * Number(button[2])}`,
      );
    } else if (button.includes("/")) {
      solution = checkLength(
        solution,
        `${Math.floor(Number(solution) / Number(button[2]))}`,
      );
    } else if (button.includes("->")) {
      solution = checkLength(
        solution,
        solution.replaceAll(button[1], button[4]),
      );
    } else if (button.includes("oct")) {
      solution = checkLength(solution, Number(solution).toString(8));
    } else if (button.includes("bksp")) {
      solution = checkLength(solution, solution.slice(0, solution.length - 1));
    } else {
      solution = checkLength(solution, solution + button[1]);
    }
  }

  return solution;
}

function part1(maxPresses) {
  const popMarker = "POP";
  const buttons = input.split(" ");
  let stack = [...buttons];
  let numbers = new Set();
  let permutation = [];

  while (stack.length > 0) {
    const current = stack.pop();

    if (current === popMarker) {
      permutation.pop();
      continue;
    }

    permutation.push(current);
    numbers.add(Number(solve(permutation)));

    if (permutation.length < maxPresses) {
      // Pop marker is needed to "divide" the branches so that permutation is popped an extra time
      stack.push(popMarker);
      stack.push(...buttons);
    } else {
      permutation.pop();
    }
  }

  return [...numbers].reduce((acc, curr) => (acc += curr));
}

function part2() {
  // Breaks on higher maxPresses values...
}

console.log("Part 1: " + part1(3));
console.log("Part 2: " + part1(6));
