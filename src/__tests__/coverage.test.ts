import { describe, expect, test } from 'bun:test';
import { diff, normalizeInstrDictExt, normalizeManualExt } from '../coverage';

describe('coverage diff', () => {
    test('normalizes prefixes consistently', () => {
        expect(normalizeInstrDictExt('rv64_zba')).toBe('zba');
        expect(normalizeInstrDictExt('rv32_i')).toBe('i');
        expect(normalizeManualExt('Zicsr')).toBe('zicsr');
    });

    test('computes common and unique extensions', () => {
        const manual = new Set(['i', 'm', 'zba']);
        const instr = new Set(['i', 'x', 'zba']);

        const result = diff(manual, instr);

        expect([...result.common].sort()).toEqual(['i', 'zba']);
        expect([...result.only_manual].sort()).toEqual(['m']);
        expect([...result.only_instr_dict].sort()).toEqual(['x']);
    });
});
