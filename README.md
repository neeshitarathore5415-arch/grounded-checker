# Grounded Checker

A lightweight JavaScript tool that checks whether claims in an
AI-generated answer are supported by a reference document.

## Features

- Claim extraction and text normalization
- Supported and unsupported verdicts
- Reference evidence and explanations
- Custom input through CLI
- Three example cases
- Automated tests
- No external dependencies or paid APIs

## Tech Stack

- JavaScript
- Node.js
- Node.js built-in test runner

## Getting Started

Requires Node.js 18 or above.

Run the included examples:

```bash
npm start
```

Check custom inputs:

```bash
npm start -- "Refunds take 5 days." "Refunds take 10 days."
```

Run automated tests:

```bash
npm test
```

## How It Works

1. Split the reference and answer into individual statements.
2. Normalize capitalization, spaces and trailing punctuation.
3. Compare each claim against the reference.
4. Return a verdict, evidence and explanation.

## Limitations

The checker uses normalized text matching rather than semantic
understanding. It may reject valid paraphrased statements.
It also does not distinguish contradictions from unsupported claims
or identify missing information.

## Future Improvement

I would improve semantic matching to recognize valid paraphrases
while preserving important details such as numbers, conditions
and negations.