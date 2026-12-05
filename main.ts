import { counterConfession } from "./src/counterConfession.ts";
import { assertValidEntry } from "./src/entryPolicy.ts";
import { writeEntry } from "./src/writeEntry.ts";

assertValidEntry(counterConfession);
writeEntry(counterConfession);
