import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My landlord's Wi-Fi password is 'RentIsDueOnTheFirst' — every login is a rent reminder I can't snooze.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
