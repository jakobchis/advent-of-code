import { readFileSync } from "fs";

const input = readFileSync("./day-02.txt", "utf8");

function part1() {
    const waypoints = "roygbv"
    let distance = 0
    let counter = 0
    let index = 0
    let found = false

    for (const instruction of input.split("")) {
        while (!found) {
            if (waypoints[index] === instruction && counter !== 0) {
                distance += counter
                found = true
            } else if (index === waypoints.length - 1){
                index = 0
                counter += 1
            } else {
                index += 1
                counter += 1
            }
        }

        found = false
        counter = 0
    }

    return distance
}

function part2() {
    // Need to precompute distance between each letter of 'roygbv' to every other letter
    // Then go through biggest distances starting from 'r' and construct new instruction set
    // Remove a letter from the original instructions each time until none left
}

console.log("Part 1: " + part1())
console.log("Part 2: " + part2())