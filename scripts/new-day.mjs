import fs from "node:fs";
import path from "node:path";
import chalk from "chalk";

const dayArg = process.argv[2];
const yearArg = process.argv[3] || String(new Date().getFullYear());

if (!dayArg) {
  console.error(
    `\n${chalk.bgRed.white.bold(" ERROR ")} Missing day number.\n${chalk.dim("Usage:")} ${chalk.cyan("npm run new 1 [year]")}\n`,
  );
  process.exit(1);
}

const day = dayArg.padStart(2, "0");
const dir = path.join(process.cwd(), yearArg, `day-${day}`);

if (fs.existsSync(dir)) {
  console.error(
    `\n${chalk.bgYellow.black.bold(" EXISTS ")} Directory already exists: ${chalk.bold(`${yearArg}/day-${day}`)}\n`,
  );
  process.exit(1);
}

fs.mkdirSync(dir, { recursive: true });

const template = `import fs from "node:fs";
import chalk from "chalk";

type Answer = number | string | bigint;

const isExample = process.argv.includes("-e") || process.argv.includes("--example");
const inputFile = isExample ? "./example.txt" : "./input.txt";
const rawInput = fs.readFileSync(new URL(inputFile, import.meta.url), "utf-8").trimEnd();

function parse(input: string) {
  return input.split(/\\r?\\n/);
}

function part1(input: string): Answer {
  const data = parse(input);
  return 0;
}

function part2(input: string): Answer {
  const data = parse(input);
  return 0;
}

function run(label: string, fn: (input: string) => Answer) {
  const start = performance.now();
  const result = fn(rawInput);
  const elapsed = (performance.now() - start).toFixed(2);

  console.log(
    \`\${chalk.bold.cyan(label)} \${chalk.gray("->")} \${chalk.bold.green(result)} \${chalk.dim(\`(\${elapsed} ms)\`)}\`
  );
}

const mode = isExample
  ? chalk.bgYellow.black.bold(" EXAMPLE ")
  : chalk.bgBlue.white.bold(" REAL ");

console.log(\`\\n\${mode} \${chalk.dim("AoC ${yearArg} | Day ${day}")}\\n\`);
run("Part 1", part1);
run("Part 2", part2);
console.log();
`;

fs.writeFileSync(path.join(dir, "index.ts"), template);
fs.writeFileSync(path.join(dir, "example.txt"), "");
fs.writeFileSync(path.join(dir, "input.txt"), "");

console.log(`
${chalk.bgGreen.black.bold(" CREATED ")} ${chalk.bold(`${yearArg}/day-${day}`)}
  ${chalk.dim("├──")} index.ts
  ${chalk.dim("├──")} example.txt
  ${chalk.dim("└──")} input.txt

${chalk.dim("Run example:")} ${chalk.cyan(`npm run dev ${dayArg} e`)}
${chalk.dim("Run real:   ")} ${chalk.cyan(`npm run dev ${dayArg}`)}
`);
