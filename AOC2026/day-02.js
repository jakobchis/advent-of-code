import { readFileSync } from "fs";

const input = readFileSync("./day-02.txt", "utf8");

function part1(input) {
    const waypoints = "roygbv"
    let distance = 0
    let counter = 0
    let index = 0
    let found = false

    for (const instruction of input) {
        while (!found) {
            if (waypoints[index] === instruction && counter !== 0) {
                distance += counter
                found = true
            } else if (index === waypoints.length - 1) {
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
    const instructions = input.split("")
    let reordered = "r"
    instructions.splice(instructions.findIndex(instr => instr === "r"), 1)
    const bestWaypoints = {
        "r": ["r", "v", "b", "g", "y", "o"],
        "o": ["o", "r", "v", "b", "g", "y"],
        "y": ["y", "o", "r", "v", "b", "g",],
        "g": ["g", "y", "o", "r", "v", "b",],
        "b": ["b", "g", "y", "o", "r", "v",],
        "v": ["v", "b", "g", "y", "o", "r",]
    }

    while (instructions.length > 0) {
        const current = reordered[reordered.length - 1]
        for (const waypoint of bestWaypoints[current]) {
            const index = instructions.findIndex(instr => instr === waypoint)
            if (index !== -1) {
                reordered += instructions[index]
                instructions.splice(index, 1)
                break
            }
        }
    }

    return part1(reordered)
}

console.log("Part 1: " + part1(input))
console.log("Part 2: " + part2())