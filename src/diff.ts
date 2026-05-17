// (longest matching substring / total_string) is more than 0.75
function fuzzy_match(a: string, b: string): boolean {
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
        return true; // how much of a_got matched
    }
    return false;
}

export function diff(instr_dict: Set<string>, manual_ext: Set<string>) {
    const matched: Set<[string, string[]]> = new Set();
    
    const only_instr = new Set();
    const only_manual = new Set();

    for (const instr_1 of instr_dict) {
        let corr_pairs = [];
        for (const instr_2 of manual_ext) {
            const matches = fuzzy_match(
                normalizeInstrDictExt(instr_1),
                normalizeManualExt(instr_2),
            );
            if (matches) {
                corr_pairs.push(instr_2);
            }
        }
        if (corr_pairs.length > 0) {
            for (let corr_pair of corr_pairs) manual_ext.delete(corr_pair);
            matched.add([instr_1, corr_pairs]);
            instr_dict.delete(instr_1);
            only_instr.add(instr_1);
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
