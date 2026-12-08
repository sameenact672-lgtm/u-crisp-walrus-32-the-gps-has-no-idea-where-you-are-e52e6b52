import { mkdirSync, writeFileSync } from "node:fs";

const gpsLine =
  "In 200 feet, turn left, then keep driving until one of us recognizes something.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${gpsLine}\n`, "utf8");
console.log(gpsLine);
