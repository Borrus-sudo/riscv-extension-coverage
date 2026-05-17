import { describe, expect, test } from 'bun:test';
import { parse_isa } from '../dict_parse';

describe('parse_isa', () => {
    test('groups extensions and captures multi-extension instructions', () => {
        const input = {
            add: { extension: ['rv_i'] },
            sub: { extension: ['rv_i'] },
            addw: { extension: ['rv_i', 'rv64_i'] },
            mul: { extension: ['rv_i', 'rv_m'] },
        };

        const ast = parse_isa(input);

        expect(ast.extensions.has('rv_i')).toBe(true);
        expect(ast.extensions.has('rv64_i')).toBe(true);
        expect(ast.extensions.has('rv_m')).toBe(true);

        const rvI = ast.extension_map.get('rv_i');
        const rv64I = ast.extension_map.get('rv64_i');
        const rvM = ast.extension_map.get('rv_m');

        expect(rvI?.length).toBe(4);
        expect(rv64I?.length).toBe(1);
        expect(rvM?.length).toBe(1);
        expect(rvI?.examples[0]).toBe('add');

        expect(ast.instructions.map((entry) => entry.name).sort()).toEqual([
            'addw',
            'mul',
        ]);
    });
});
