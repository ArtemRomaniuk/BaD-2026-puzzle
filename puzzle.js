import Graph from "./Graph.js";
import fs from "node:fs/promises";

const numbersString = await fs.readFile("./puzzle_source.txt", {
  encoding: "utf8",
});
const numbers = numbersString.split("\n");
const lefts = [];
const rights = [];
numbers.forEach((num) => {
  lefts.push(num.substring(0, 2));
  rights.push(num.substring(4));
});

const adjacencyList = {};
numbers.forEach((num, i) => {
  adjacencyList[num] = [];
  numbers.forEach((num2, i2) => {
    if (i !== i2 && rights[i] === lefts[i2]) adjacencyList[num].push(num2);
  });
});

const puzzleGraph = new Graph(adjacencyList);
// puzzleGraph.print();
puzzleGraph.dfs();
let answer = puzzleGraph.maxPath.map((num, i) => {
  if (i === 0) return num;
  else return num.substring(2);
});
answer = answer.join("");
console.log(answer);
console.log(answer.length);
