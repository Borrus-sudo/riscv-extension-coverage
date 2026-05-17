type Node = { id: number; label: string };
type Edge = { from: number; to: number };

// The output is formatted as needed by viz.js in the frontend
export function createGraph(
    instructions: { name: string; extension: string[] }[],
): { nodes: Node[]; edges: Edge[] } {
    const nodes: Node[] = [];
    const edges: Edge[] = [];
    const id_map: Map<string, number> = new Map();
    const cache: Map<number, boolean> = new Map();

    let id = 0;
    const max_id = 10000; // maximum upperbound of nodes
    for (const instruction of instructions) {
        instruction.extension = instruction.extension.sort((a, b) =>
            a < b ? -1 : a == b ? 0 : 1,
        );
        for (const ext_name of instruction.extension) {
            if (!id_map.has(ext_name)) {
                id_map.set(ext_name, id);
                nodes.push({ id, label: ext_name });
                id++;
            }
        }
        for (let i = 0; i < instruction.extension.length; i++) {
            for (let j = i + 1; j < instruction.extension.length; j++) {
                const from_id = id_map.get(instruction.extension[i])!;
                const to_id = id_map.get(instruction.extension[j])!;

                const cache_id = from_id * max_id + to_id; // makeshift but performant hashify function

                if (cache.has(cache_id)) continue;
                edges.push({
                    from: from_id,
                    to: to_id,
                });
                cache.set(cache_id, true);
            }
        }
    }
    return { nodes, edges };
}

export async function log(data: { nodes: Node[]; edges: Edge[] }) {
    await Bun.write('./data/graph.json', JSON.stringify(data, null, 2));
}
