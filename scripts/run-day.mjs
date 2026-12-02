import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const dayArg = args[0];

if (!dayArg) {
  console.error("Missing day number. Usage: npm run dev 1 [e] [year]");
  process.exit(1);
}

const isExample =
  args.includes("e") || args.includes("-e") || args.includes("--example");
const yearArg =
  args.find((arg) => /^\d{4}$/.test(arg)) || String(new Date().getFullYear());
const day = dayArg.padStart(2, "0");
const filePath = path.join(process.cwd(), yearArg, `day-${day}`, "index.ts");

if (!fs.existsSync(filePath)) {
  console.error(`File not found: ${yearArg}/day-${day}/index.ts`);
  console.error(`Run "npm run new ${dayArg}" first.`);
  process.exit(1);
}

const tsxArgs = ["tsx", "watch", filePath];
if (isExample) tsxArgs.push("--example");

spawn("npx", tsxArgs, { stdio: "inherit", shell: true });
