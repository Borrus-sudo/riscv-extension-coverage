import { describe, expect, test } from 'bun:test';
import { parseManualIsa } from '../manual';

describe('parseManualIsa', () => {
    test('parses extensions from different HTML patterns', () => {
        const html = `
            <p>Zicsr extension</p>
            <p><code>M</code> extension</p>
            <a href="#ext:Zifencei">link</a>
        `;

        const extensions = parseManualIsa(html);

        expect(extensions.has('zicsr')).toBe(true);
        expect(extensions.has('m')).toBe(true);
        expect(extensions.has('zifencei')).toBe(true);
    });
});
