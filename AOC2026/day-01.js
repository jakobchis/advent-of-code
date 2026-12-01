import { readFileSync } from "fs";

const input = readFileSync("./day-01.txt", "utf8").split("\n");

function part1() {
    const map = new Map()
    for (const id of input) {
        const prev = map.get(Number(id))
        map.set(Number(id), prev ? prev + 1 : 1)
    }

    const sortedMap = [...map.entries()].sort((a, b) => b[1] - a[1])
    const [first, second, third] = sortedMap

    return first[0] * second[0] * third[0]
}

function part2() {
    const map = new Map()
    for (const id of input) {
        const prev = map.get(Number(id))
        map.set(Number(id), prev ? prev + 1 : 1)
    }

    const sortedMap = [...map.entries()].sort((a, b) => a[1] - b[1])
    const [first, second, third] = sortedMap

    return first[0] * second[0] * third[0]
}

console.log("Part 1: " + part1())
console.log("Part 2: " + part2())