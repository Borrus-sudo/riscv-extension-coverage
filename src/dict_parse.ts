import isa from '../data/instr_dict.json';

interface Instruction {
    extension: string[];
}

interface AST {
    extension_map: Map<string, { examples: string[]; length: number }>;
    instructions: (Instruction & { name: string })[];
    extensions: Set<string>;
}

/*
 * Parses the instr_dict for finding all the extensions along with examples. 
   It also finds the instructions that are used in more than one extension! 
 */
export function parse_isa(instruction_set: Record<string, Instruction>): AST {
    const instructions = Object.keys(instruction_set);

    const extension_map: AST['extension_map'] = new Map();
    const extensions: AST['extensions'] = new Set();
    const simplified_instruction_view: AST['instructions'] = [];

    for (const instruction_name of instructions) {
        const meta = instruction_set[instruction_name]!;
        const length = meta.extension.length;
        if (length > 1) {
            simplified_instruction_view.push({
                name: instruction_name,
                extension: meta.extension,
            });
        }
        for (let ext_name of meta.extension) {
            const curr = extension_map.get(ext_name) ?? {
                examples: [],
                length: 0,
            };

            if (curr.examples.length < 10) {
                curr.examples.push(instruction_name);
            }
            curr.length++;

            extension_map.set(ext_name, curr);
            extensions.add(ext_name);
        }
    }
    return {
        extension_map,
        instructions: simplified_instruction_view,
        extensions,
    };
}

/**
 * Terminal display function of the ouput
 */
function display({ extension_map, instructions }: AST) {
    for (let [ext, instructions] of extension_map.entries()) {
        console.log(
            `${ext} | ${instructions.length} | e.g. ${instructions.examples[0]}`,
        );
    }
    for (let instruction of instructions) {
        console.log(`${instruction.name} | ${instruction.extension.length}`);
    }
}

/*
  Write the output to JSON files. Those files are given to the frontend for visualization
 */
export async function log({ extension_map, instructions }: AST) {
    const ext_map_arr = [];
    const multiple_ext_arr = [];
    for (let [ext, instructions] of extension_map.entries()) {
        ext_map_arr.push({
            name: ext,
            length: instructions.length,
            instructions: instructions.examples,
        });
    }
    for (let instruction of instructions) {
        multiple_ext_arr.push({
            name: instruction.name,
            extensions: instruction.extension,
        });
    }
    await Bun.write(
        './data/extensions.json',
        JSON.stringify(ext_map_arr, null, 2),
    );
    await Bun.write(
        './data/instructions.json',
        JSON.stringify(multiple_ext_arr, null, 2),
    );
}

if (import.meta.main) {
    const ast = parse_isa(isa);
    display(ast);
}
