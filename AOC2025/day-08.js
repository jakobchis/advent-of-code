import { readFileSync } from "fs";

const input = readFileSync("./day-08.txt", "utf8");

const part1 = () => {
  const points = input.split("\n").map((pos) => pos.split(",").map(Number));

  const edges = [];
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const distance = getDist(points[i], points[j]);

      edges.push({
        firstPointIndex: i,
        secondPointIndex: j,
        distance,
      });
    }
  }

  edges.sort((a, b) => a.distance - b.distance);

  let circuits = points.map((_, index) => [index]);

  const limit = 1000;
  for (let k = 0; k < limit; k++) {
    const { firstPointIndex, secondPointIndex } = edges[k];

    const circuitWithFirstPoint = circuits.find((c) =>
      c.includes(firstPointIndex)
    );
    const circuitWithSecondPoint = circuits.find((c) =>
      c.includes(secondPointIndex)
    );

    if (circuitWithFirstPoint !== circuitWithSecondPoint) {
      circuitWithFirstPoint.push(...circuitWithSecondPoint);
      circuits.splice(circuits.indexOf(circuitWithSecondPoint), 1);
    }
  }

  // Sort and return the size of the 3 largest circuits
  circuits.sort((a, b) => b.length - a.length);
  return circuits[0].length * circuits[1].length * circuits[2].length;
};

const getDist = (p1, p2) => {
  return Math.hypot(p2[0] - p1[0], p2[1] - p1[1], p2[2] - p1[2]);
};

const part2 = () => {
  const points = input.split("\n").map((pos) => pos.split(",").map(Number));

  const edges = [];
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const distance = getDist(points[i], points[j]);

      edges.push({
        firstPointIndex: i,
        secondPointIndex: j,
        distance,
      });
    }
  }

  edges.sort((a, b) => a.distance - b.distance);

  let circuits = points.map((_, index) => [index]);
  let index = 0;

  while (circuits.length > 1) {
    const { firstPointIndex, secondPointIndex } = edges[index];

    const circuitWithFirstPoint = circuits.find((c) =>
      c.includes(firstPointIndex)
    );
    const circuitWithSecondPoint = circuits.find((c) =>
      c.includes(secondPointIndex)
    );

    if (circuitWithFirstPoint !== circuitWithSecondPoint) {
      circuitWithFirstPoint.push(...circuitWithSecondPoint);
      circuits.splice(circuits.indexOf(circuitWithSecondPoint), 1);
    }

    index++;
  }

  // Multiple x coordinates of last edge used to create the single circuit
  const { firstPointIndex, secondPointIndex } = edges[index - 1];
  return points[firstPointIndex][0] * points[secondPointIndex][0];
};

console.log(part1());
console.log(part2());
