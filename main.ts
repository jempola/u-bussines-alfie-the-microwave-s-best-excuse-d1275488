// Writes this entry's one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "I spun the plate, lit the light, and beeped right on time — keeping the food cold was the only part I outsourced.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
// One line, no trailing newline: the gate counts exactly what is written.
