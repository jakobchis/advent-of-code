import { readFileSync } from "fs";

const input = readFileSync("./day-11.txt", "utf8");

const nodes = input.split("\n").reduce((acc, curr) => {
  const [key, value] = curr.split(": ");
  return {
    ...acc,
    [key]: value.split(" "),
  };
}, {});

const recurse = (key, target, nodes, memo) => {
  if (key === target) {
    return 1;
  }

  let numPaths = 0;
  if (nodes?.[key]) {
    for (const output of nodes[key]) {
      numPaths += memo?.[output] ?? recurse(output, target, nodes, memo);
    }
  }

  memo[key] = numPaths;
  return numPaths;
};

const part1 = () => {
  const numPaths = recurse("you", "out", nodes, {});

  return numPaths;
};

const part2 = () => {
  const numPaths1 = recurse("svr", "fft", nodes, {});
  const numPaths2 = recurse("fft", "dac", nodes, {});
  const numPaths3 = recurse("dac", "out", nodes, {});

  return numPaths1 * numPaths2 * numPaths3;
};

console.log(part1());
console.log(part2());
