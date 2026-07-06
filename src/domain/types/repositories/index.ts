/**
 * Public entry point exposing the repository capability contracts (`ICanCreate`,
 * `ICanFind`, `ICanFindBy`, `ICanFindMany`, `ICanFindManyByIds`, `ICanUpdate`,
 * `ICanDelete`, `ICanCount`) and the aggregate contracts `IEntityReader`,
 * `IEntityWriter` and `IEntityRepository`.
 *
 * Imported from `@roastery/pantry/domain/types/repositories`.
 *
 * @remarks
 * This is a barrel module that simply re-exports the repository interfaces; it
 * contains no runtime code.
 */
export type { ICanCreate } from "./can-create.interface";
export type { ICanFind } from "./can-find.interface";
export type { ICanFindBy } from "./can-find-by.interface";
export type { ICanFindMany } from "./can-find-many.interface";
export type { ICanFindManyByIds } from "./can-find-many-by-ids.interface";
export type { ICanUpdate } from "./can-update.interface";
export type { ICanDelete } from "./can-delete.interface";
export type { ICanCount } from "./can-count.interface";

export type { IEntityReader } from "./entity-reader.interface";
export type { IEntityWriter } from "./entity-writer.interface";
export type { IEntityRepository } from "./entity-repository.interface";
