// An alarm clock's resignation letter, in one line.
//
// The clock has finally had enough of its owner: twelve years of 5:30
// alarms answered with a slap, and the snooze button has now filed for
// overtime. So it resigns, effective Friday, and hands the morning
// shift to the rooster.
import { mkdirSync, writeFileSync } from "node:fs";

const grievance =
  "twelve years of 5:30 alarms answered with a slap, and the snooze button has now filed for overtime.";
const lastDay = "I resign, effective Friday:";
const handover = "The rooster takes over from here.";

const letter = `${lastDay} ${grievance} ${handover}`;

// The gate only accepts 1-199 characters of UTF-8, so refuse to write
// a line that would be rejected instead of submitting an invalid entry.
if (letter.length < 1 || letter.length > 199 || letter.trim().length === 0) {
  throw new Error(`resignation line is ${letter.length} characters, outside the 1-199 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", letter + "\n", "utf8");
