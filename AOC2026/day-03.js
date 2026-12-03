import { readFileSync } from "fs";

const input = readFileSync("./day-03.txt", "utf8");
const grid = input.split("\n").map(row => row.split(""))

function part1() {
    let squares = []

    for (let y = 0; y < grid.length; y++) {
        for (let x = 0; x < grid.length; x++) {
            if (grid[y][x] !== "#") {
                continue
            }

            const spacesToCheck = Math.min(grid.length - y, grid.length - x)
            for (let i = 1; i < spacesToCheck; i++) {
                if (grid[y + i][x] === "#" &&
                    grid[y][x + i] === "#" &&
                    grid[y + i][x + i] === "#"
                ) {
                    squares.push([
                        [y, x], [y + i, x], [y, x + i], [y + i, x + i]])
                }
            }
        }
    }

    return squares.length
}

function part2() {
    let squares = []

    for (let y = 0; y < grid.length; y++) {
        for (let x = 0; x < grid.length; x++) {
            const topLeftPoint = { y, x }
            if (grid[topLeftPoint.y][topLeftPoint.x] !== "#") {
                continue
            }

            for (let y2 = y; y2 < grid.length; y2++) {
                for (let x2 = x + 1; x2 < grid.length; x2++) {
                    const topRightPoint = { y: y2, x: x2 }
                    if (grid[topRightPoint.y][topRightPoint.x] !== "#") {
                        continue
                    }

                    // For every set of top # corners, check for valid bottom corners to complete the square
                    const yDistance = Math.abs(y2 - y)
                    const xDistance = Math.abs(x2 - x)
                    const bottomRightPoint = { y: topRightPoint.y + xDistance, x: topRightPoint.x - yDistance }
                    const bottomLeftPoint = { y: bottomRightPoint.y - yDistance, x: bottomRightPoint.x - xDistance }
                    if (grid?.[bottomRightPoint.y]?.[bottomRightPoint.x] === "#" && grid?.[bottomLeftPoint.y]?.[bottomLeftPoint.x] === "#") {
                        squares.push([topLeftPoint, topRightPoint, bottomRightPoint, bottomLeftPoint])
                    }
                }
            }
        }
    }

    return squares.length
}

console.log("Part 1: " + part1())
console.log("Part 2: " + part2())