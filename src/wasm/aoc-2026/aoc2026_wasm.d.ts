/* tslint:disable */
/* eslint-disable */

export class WasmSolution {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    get part1(): string | undefined;
    set part1(value: string | null | undefined);
    get part2(): string | undefined;
    set part2(value: string | null | undefined);
}

export function solve(day: number, part: number, input: string): Promise<WasmSolution>;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly __wbg_get_wasmsolution_part1: (a: number) => [number, number];
    readonly __wbg_get_wasmsolution_part2: (a: number) => [number, number];
    readonly __wbg_set_wasmsolution_part1: (a: number, b: number, c: number) => void;
    readonly __wbg_set_wasmsolution_part2: (a: number, b: number, c: number) => void;
    readonly __wbg_wasmsolution_free: (a: number, b: number) => void;
    readonly solve: (a: number, b: number, c: number, d: number) => any;
    readonly wasm_bindgen_d47176c4c4a9206___convert__closures_____invoke___js_sys_3eac3b63424308a1___Function_fn_wasm_bindgen_d47176c4c4a9206___JsValue_____wasm_bindgen_d47176c4c4a9206___sys__Undefined___js_sys_3eac3b63424308a1___Function_fn_wasm_bindgen_d47176c4c4a9206___JsValue_____wasm_bindgen_d47176c4c4a9206___sys__Undefined_______true_: (a: number, b: number, c: any, d: any) => void;
    readonly wasm_bindgen_d47176c4c4a9206___convert__closures_____invoke___wasm_bindgen_d47176c4c4a9206___JsValue__core_37ee0ce0c4cd57d5___result__Result_____wasm_bindgen_d47176c4c4a9206___JsError___true_: (a: number, b: number, c: any) => [number, number];
    readonly __wbindgen_exn_store: (a: number) => void;
    readonly __externref_table_alloc: () => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_destroy_closure: (a: number, b: number) => void;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __externref_table_dealloc: (a: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
