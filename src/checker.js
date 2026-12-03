export function extractClaims(text) {
    return text
        .split(/(?<=[.!?])\s+|[;\n]+/)
        .map(claim => claim.trim())
        .filter(Boolean);
}

export function normalize(text) {
    return text
        .toLowerCase()
        .replace(/\s+/g, " ")
        .replace(/[.!?]+$/, "")
        .trim();
}

export function checkGrounding(reference, answer) {
    const referenceClaims = extractClaims(reference);
    const answerClaims = extractClaims(answer);

    return answerClaims.map(claim => {
        const evidence = referenceClaims.find(
            text => normalize(text) === normalize(claim)
        );

        return {
            claim,
            verdict: evidence ? "supported" : "unsupported",
            evidence: evidence || null,
            reason: evidence
                ? "Claim matches the reference document."
                : "Claim could not be verified from the reference document."
        };
    });
}