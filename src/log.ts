import { log } from 'node:console';
import isa from '../data/instr_dict.json';
import { parse_isa, log as log_isa } from './dict_parse';
import { createGraph, log as log_graph } from './graph';
import { log_diff } from './coverage';


// Just some glue code
if (import.meta.main) {
    const ast = parse_isa(isa);
    await log_isa(ast);
    const graph = createGraph(ast.instructions);
    await log_graph(graph);
    await log_diff();
}
