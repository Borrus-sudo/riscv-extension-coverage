/*
  Simple regex based heuristic for finding extensions inside the riscv-spec.html. 
  We use simple regex to achieve the same. riscv-spec.html is compiled from https://github.com/riscv/riscv-isa-manual so that searching
  becomes easier and efficient
 */
export function parseManualIsa(input: string): Set<string> {
    const possibleExtensions =
        /(Z\w+)\s+extension|<code>(\w)+<\/code> extension|"#ext:(\w+)"/gi;
    const matches = new Set<string>();
    for (const m of input.matchAll(possibleExtensions)) {
        if (m[1]) {
            matches.add(m[1].toLowerCase());
        } else if (m[2]) {
            matches.add(m[2].toLowerCase());
        } else if (m[3]) {
            matches.add(m[3].toLowerCase());
        }
    }
    return matches;
}
