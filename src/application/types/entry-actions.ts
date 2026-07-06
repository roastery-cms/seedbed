import type { ValueTypes } from "./value-types";

/**
 * Maps each entry kind (UUID or slug) to a handler that produces a value of type `T`.
 *
 * @typeParam T - The value produced by each handler.
 *
 * @see {@link ValueTypes}
 */
export type EntryActions<T> = Record<ValueTypes, () => T>;
