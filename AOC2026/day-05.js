import { readFileSync } from "fs";

const input = readFileSync("./day-05.txt", "utf8");

function checkLength(prev, next) {
  const maxDigits = 4;
  return next.length > maxDigits ? prev : next;
}

function applyButton(button, currentValue) {
  let nextValue = currentValue;

  if (button.includes("*")) {
    nextValue = checkLength(
      nextValue,
      `${Number(nextValue) * Number(button[2])}`,
    );
  } else if (button.includes("/")) {
    nextValue = checkLength(
      nextValue,
      `${Math.floor(Number(nextValue) / Number(button[2]))}`,
    );
  } else if (button.includes("->")) {
    nextValue = checkLength(
      nextValue,
      nextValue.replaceAll(button[1], button[4]),
    );
  } else if (button.includes("oct")) {
    nextValue = checkLength(nextValue, Number(nextValue).toString(8));
  } else if (button.includes("bksp")) {
    nextValue = checkLength(
      nextValue,
      nextValue.slice(0, nextValue.length - 1),
    );
  } else {
    nextValue = checkLength(nextValue, nextValue + button[1]);
  }

  return nextValue;
}

function part1(maxPresses) {
  const buttons = input.split(" ");
  let numbers = new Set();
  let displayStates = new Set(["0"]);

  for (let i = 0; i < maxPresses; i++) {
    let nextDisplayStates = new Set();

    for (const state of displayStates) {
      for (const button of buttons) {
        const next = applyButton(button, state);
        nextDisplayStates.add(next);
        numbers.add(Number(next));
      }
    }

    displayStates = nextDisplayStates;
  }

  return [...numbers].reduce((acc, curr) => (acc += curr));
}

function part2() {
  // Not needed
}

console.log("Part 1: " + part1(3));
console.log("Part 2: " + part1(100));
