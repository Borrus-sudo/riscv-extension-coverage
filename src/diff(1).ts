// (longest matching substring / total_string) is more than 0.75
function fuzzy_match(a: string, b: string): number {
    const dp = Array(a.length + 1)
        .fill(undefined)
        .map((_) => Array(b.length + 1).fill(0));

    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            if (a[i - 1] == b[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1] + 1;
            } else {
                dp[i][j] = Math.max(dp[i - 1][j]!, dp[i][j - 1]);
            }
        }
    }

    const matched_length = dp[a.length][b.length];
    const a_percentage = matched_length / a.length;
    const b_percentage = matched_length / b.length;
    // threshold not matched
    if (a_percentage >= 0.75 && b_percentage >= 0.75) {
        return a_percentage; // how much of a_got matched
    }
    return -1;
}

export function diff(instr_dict: Set<string>, manual_ext: Set<string>) {
    // for each instruction we have to fuzzy match it to the oe in manualExtension. So how does one do this?
    const matched: Set<[string, string]> = new Set();
    for (const instr_1 of instr_dict) {
        // for each instruction we have to find the most matching manualExt
        let match_score = 0;
        let corr_pair = undefined;
        for (const instr_2 of manual_ext) {
            const this_score = fuzzy_match(
                normalizeInstrDictExt(instr_1),
                normalizeManualExt(instr_2),
            );
            match_score = Math.max(match_score, this_score);
            if (match_score == this_score) {
                corr_pair = instr_2;
            }
        }
        if (corr_pair) {
            manual_ext.delete(corr_pair);
            instr_dict.delete(instr_1);
            matched.add([instr_1, corr_pair]);
        }
    }
    return {
        instr_dict,
        manualExt: manual_ext,
        intersection: matched,
    };
}

export function normalizeInstrDictExt(ext: string): string {
    return ext.toLowerCase().replace(/^(rv64_|rv32_|rv_)/, '');
}

export function normalizeManualExt(ext: string): string {
    return ext.toLowerCase();
}
