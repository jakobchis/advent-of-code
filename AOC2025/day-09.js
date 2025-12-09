import { readFileSync } from "fs";

const input = readFileSync("./day-09.txt", "utf8");

const part1 = () => {
  const tiles = input
    .split("\n")
    .map((tile) => tile.split(",").map((character) => Number(character)));
  let biggestRectangle = 0;
  for (let y = 0; y < tiles.length; y++) {
    for (let x = y + 1; x < tiles.length; x++) {
      const length = Math.abs(tiles[y][0] - tiles[x][0]) + 1;
      const width = Math.abs(tiles[y][1] - tiles[x][1]) + 1;
      const rectangle = length * width;
      if (rectangle > biggestRectangle) {
        biggestRectangle = rectangle;
      }
    }
  }

  return biggestRectangle;
};

const part2 = () => {};

console.log(part1());
console.log(part2());
