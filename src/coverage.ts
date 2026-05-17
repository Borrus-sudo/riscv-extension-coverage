import isa from '../data/instr_dict.json';
import { parseManualIsa } from './manual';
import { parse_isa } from './dict_parse';

export function normalizeInstrDictExt(ext: string): string {
    return ext
        .toLowerCase()
        .replace(/^(rv64_|rv32_|rv_|rv_\w_|rv32_\w_|rv64_\w_)/, '');
}

export function normalizeManualExt(ext: string): string {
    return ext.toLowerCase();
}

// Simple string matching function. I did try to use a fuzzy matching one too, but imo this gives the best result!
export function diff(
    riscv_manual_ext: Set<string>,
    instr_dict_ext: Set<string>,
) {
    const common = new Set();
    for (let manual_ext of riscv_manual_ext) {
        if (instr_dict_ext.has(manual_ext)) {
            common.add(manual_ext);
        }
    }
    return {
        only_manual: riscv_manual_ext.difference(common),
        only_instr_dict: instr_dict_ext.difference(common),
        common,
    };
}

export async function log_diff() {
    const htmlPath = './data/riscv-spec.html';
    const html = await Bun.file(htmlPath).text();

    const riscv_manual_ext = new Set(
        [...parseManualIsa(html)].map(normalizeManualExt),
    );
    const instr_dict_ext = new Set(
        [...parse_isa(isa).extensions].map(normalizeInstrDictExt),
    );
    const res = diff(riscv_manual_ext, instr_dict_ext);
    const json = {
        common: [...res.common],
        only_manual: [...res.only_manual],
        only_instr_dict: [...res.only_instr_dict],
    };
    await Bun.write('./data/coverage.json', JSON.stringify(json, null, 2));
}
if (import.meta.main) {
    const htmlPath = './data/riscv-spec.html';
    const html = await Bun.file(htmlPath).text();

    const riscv_manual_ext = new Set(
        [...parseManualIsa(html)].map(normalizeManualExt),
    );
    const instr_dict_ext = new Set(
        [...parse_isa(isa).extensions].map(normalizeInstrDictExt),
    );
    const res = diff(riscv_manual_ext, instr_dict_ext);

    console.log('--- COMMON ---');
    for (const item of res.common) {
        console.log(item);
    }

    console.log('\n--- ONLY IN MANUAL ---');
    for (const item of res.only_manual) {
        console.log(item);
    }

    console.log('\n--- ONLY IN INSTR_DICT ---');
    for (const item of res.only_instr_dict) {
        console.log(item);
    }
}
