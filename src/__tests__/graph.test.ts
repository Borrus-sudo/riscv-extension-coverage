import { describe, expect, test } from 'bun:test';
import { createGraph } from '../graph';

describe('createGraph', () => {
    test('creates unique nodes and edges for extension pairs', () => {
        const instructions = [
            { name: 'foo', extension: ['ext_a', 'ext_b', 'ext_c'] },
            { name: 'bar', extension: ['ext_b', 'ext_c'] },
        ];

        const graph = createGraph(instructions);

        expect(graph.nodes.length).toBe(3);
        expect(graph.edges.length).toBe(3);

        const edgePairs = graph.edges
            .map((edge) => [edge.from, edge.to].sort().join('-'))
            .sort();

        const uniquePairs = new Set(edgePairs);
        expect(uniquePairs.size).toBe(edgePairs.length);
    });
});
