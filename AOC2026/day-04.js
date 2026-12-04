import { readFileSync } from "fs";

const originalInput = readFileSync("./day-04.txt", "utf8").split("\n");

function part1(input) {
    let shortestCycleLengths = []
    for (const barcode of input) {
        let cycleSize = 1
        let found = false
        while (!found) {
            const chunks = [];
            for (let i = 0; i < barcode.length; i += cycleSize) {
                chunks.push(barcode.slice(i, i + cycleSize));
            }

            let isChunkValid = true
            for (let i = 0; i < chunks.length; i++) {
                for (let n = i + 1; n < chunks.length; n++) {
                    const otherChunk = chunks[i]
                    const thisChunk = chunks[n]
                    for (let x = 0; x < thisChunk.length; x++) {
                        if (otherChunk[x] !== "?" && thisChunk[x] !== "?" && otherChunk[x] !== thisChunk[x]) {
                            isChunkValid = false;
                        }
                    }
                }
            }

            if (isChunkValid) {
                found = true
                shortestCycleLengths.push(cycleSize)
            }

            cycleSize++
        }
    }

    return shortestCycleLengths.reduce((acc, curr) => acc += curr)
}

function part2() {
    const newInput = [originalInput.join("")]
    return part1(newInput)
}

console.log("Part 1: " + part1(originalInput))
console.log("Part 2: " + part2())