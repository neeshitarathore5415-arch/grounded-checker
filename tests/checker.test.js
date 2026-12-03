import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { checkGrounding } from "../src/checker.js";

const examples = JSON.parse(
    readFileSync(new URL("../examples.json", import.meta.url), "utf-8")
);

examples.forEach(example => {
    test(example.name, () => {
        const results = checkGrounding(
            example.reference,
            example.answer
        );

        const verdicts = results.map(result => result.verdict);

        assert.deepEqual(verdicts, example.expected);
    });
});

test("Handles capitalization and extra spaces", () => {
    const results = checkGrounding(
        "Refunds take 5 days.",
        "REFUNDS take   5 days."
    );

    assert.equal(results[0].verdict, "supported");
});

test("Detects contradictory claims", () => {
    const results = checkGrounding(
        "Gift cards are not refundable.",
        "Gift cards are refundable."
    );

    assert.equal(results[0].verdict, "unsupported");
});

test("Handles empty answers", () => {
    assert.deepEqual(
        checkGrounding("Refunds take 5 days.", ""),
        []
    );
});