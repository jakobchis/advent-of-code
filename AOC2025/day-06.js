import { readFileSync } from "fs";

const input = readFileSync("./day-06.txt", "utf8");

const part1 = () => {
  let rows = input.split("\n");
  const operators = rows
    .pop()
    .split(" ")
    .filter((o) => o !== "");
  const problems = [];

  // Scan rows and push numbers to a problems list for every number encountered
  // numProblems = numNumbers encountered on any row on the list
  // numNumbers in each problem = y - 1 for the operators row
  for (let y = 0; y < rows.length; y++) {
    const numbers = rows[y].split(" ").filter((n) => n !== "");
    for (let x = 0; x < numbers.length; x++) {
      if (!problems[x]) {
        problems.push([]);
      }
      problems[x].push(numbers[x]);
    }
  }

  let grandTotal = 0;
  for (let y = 0; y < problems.length; y++) {
    const equation = problems[y].join(operators[y]);
    grandTotal += eval(equation);
  }

  return grandTotal;
};

const part2 = () => {
  let rows = input.split("\n");
  let operators = rows
    .pop()
    .split(" ")
    .filter((o) => o !== "")
    .reverse();

  // Start at [xEnd, yStart]
  // Increment y += 1 and add each encountered digit to the number, then increment x -= 1
  // Once at the end of a column (y + 1 === rows.length), if we have a number, add the number to the problem
  // If at the end of a column WITHOUT a number, it's a separator column, so add the problem to the problems list
  let problems = [];
  let problem = [];
  for (let x = rows[0].length - 1; x >= 0; x--) {
    let numbers = [];
    for (let y = 0; y < rows.length; y++) {
      const digit = rows[y][x];

      if (digit !== " ") {
        numbers.push(digit);
      }

      if (numbers.length && y + 1 === rows.length) {
        problem.push(numbers);
      } else if (!numbers.length && y + 1 === rows.length) {
        problems.push(problem);
        problem = [];
      }
    }
  }

  // Last problem doesn't have a separator column so add it now
  problems.push(problem);
  problem = [];

  let grandTotal = 0;
  for (let y = 0; y < problems.length; y++) {
    // Join each problem by the corresponding operator, get rid of comma array remnants
    const equation = problems[y].join(operators[y]).replaceAll(",", "");
    grandTotal += eval(equation);
  }

  return grandTotal;
};

console.log(part1());
console.log(part2());
