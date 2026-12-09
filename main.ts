import { mkdirSync, writeFileSync } from "node:fs";

const joke = [
  "My ex set the Wi-Fi password to 'MoveOnAlready' —",
  "I did, but my laptop still tries to reconnect at 2 a.m.",
].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${joke}\n`, "utf8");
