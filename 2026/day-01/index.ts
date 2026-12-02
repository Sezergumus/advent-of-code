import fs from "node:fs";
import chalk from "chalk";

type Answer = number | string | bigint;

const isExample =
  process.argv.includes("-e") || process.argv.includes("--example");
const inputFile = isExample ? "./example.txt" : "./input.txt";
const rawInput = fs
  .readFileSync(new URL(inputFile, import.meta.url), "utf-8")
  .trimEnd();

function parse(input: string) {
  return input.split(/\r?\n/);
}

function part1(input: string): Answer {
  const data = parse(input);
  const idMap: Record<string, number> = {};

  for (const el of data) {
    idMap[el] = (idMap[el] ?? 0) + 1;
  }

  const top3 = Object.entries(idMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  return top3.reduce((acc, [id]) => acc * Number(id), 1);
}

function part2(input: string): Answer {
  const data = parse(input);

  const idMap: Record<string, number> = {};

  for (const el of data) {
    idMap[el] = (idMap[el] ?? 0) + 1;
  }

  const least3 = Object.entries(idMap)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3);

  return least3.reduce((acc, [id]) => acc * Number(id), 1);
}

function run(label: string, fn: (input: string) => Answer) {
  const start = performance.now();
  const result = fn(rawInput);
  const elapsed = (performance.now() - start).toFixed(2);

  console.log(
    `${chalk.bold.cyan(label)} ${chalk.gray("->")} ${chalk.bold.green(result)} ${chalk.dim(`(${elapsed} ms)`)}`,
  );
}

const mode = isExample
  ? chalk.bgYellow.black.bold(" EXAMPLE ")
  : chalk.bgBlue.white.bold(" REAL ");

console.log(`\n${mode} ${chalk.dim("AoC 2026 | Day 01")}\n`);
run("Part 1", part1);
run("Part 2", part2);
console.log();
