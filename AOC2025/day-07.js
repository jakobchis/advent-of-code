import { readFileSync } from "fs";

const input = readFileSync("./day-07.txt", "utf8");

const part1 = () => {
  const grid = input.split("\n").map((row) => row.split(""));
  const startY = grid.findIndex((row) => row.some((c) => c === "S"));
  const startX = grid[startY].findIndex((c) => c === "S");

  let splitBeams = new Set();

  const shootBeam = (startY, startX, grid) => {
    for (let y = startY; y < grid.length; y++) {
      if (grid[y][startX] === "^") {
        const splitBeam = `${y}-${startX}`;
        if (splitBeams.has(splitBeam)) {
          break;
        }

        splitBeams.add(splitBeam);

        shootBeam(y, startX - 1, grid);
        shootBeam(y, startX + 1, grid);

        break;
      }
    }
  };

  shootBeam(startY, startX, grid);

  return splitBeams.size;
};

const part2 = () => {
  const grid = input.split("\n").map((row) => row.split(""));
  const startY = grid.findIndex((row) => row.some((c) => c === "S"));
  const startX = grid[startY].findIndex((c) => c === "S");

  const memo = {};

  const shootBeam = (startY, startX, grid) => {
    const key = `${startY},${startX}`;
    if (key in memo) {
      return memo[key];
    }

    let totalFromHere = 0;
    for (let y = startY; y < grid.length; y++) {
      if (grid[y][startX] === "^") {
        totalFromHere =
          1 + shootBeam(y, startX - 1, grid) + shootBeam(y, startX + 1, grid);
        break;
      }
    }

    memo[key] = totalFromHere;
    return totalFromHere;
  };

  shootBeam(startY, startX, grid);

  return Number(memo[`${startY},${startX}`]) + 1;
};

console.log(part1());
console.log(part2());
