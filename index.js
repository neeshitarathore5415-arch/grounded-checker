import { readFileSync } from "node:fs";
import { checkGrounding } from "./src/checker.js";

const [, , reference, answer] = process.argv;

if (reference && answer) {
    const results = checkGrounding(reference, answer);
    console.table(results);
} else if (reference || answer) {
    console.log("Please provide both reference and answer.");
    process.exitCode = 1;
} else {
    const examples = JSON.parse(
        readFileSync(new URL("./examples.json", import.meta.url), "utf-8")
    );

    examples.forEach(example => {
        console.log(`\n--- ${example.name} ---`);

        console.table(
            checkGrounding(example.reference, example.answer)
        );
    });
}