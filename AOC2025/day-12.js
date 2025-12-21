import { readFileSync } from "fs";

const input = readFileSync("./day-12.txt", "utf8");

const part1 = () => {
  const inputSplit = input.split("\n\n");
  const regions = inputSplit.slice(-1)[0].split("\n");

  let validRegions = 0;

  for (const region of regions) {
    const [dimensions, presentCounts] = region.split(": ");

    const [length, width] = dimensions.split("x").map(Number);
    const area = Math.floor(length / 3) * Math.floor(width / 3);

    const isValidRegion =
      area >=
      presentCounts
        .split(" ")
        .map(Number)
        .reduce((acc, curr) => (acc += curr), 0);

    if (isValidRegion) {
      validRegions++;
    }
  }

  return validRegions;
};

const part2 = () => {};

console.log(part1());
console.log(part2());
