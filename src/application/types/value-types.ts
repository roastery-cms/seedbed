/**
 * Discriminates whether a resource identifier is a UUID or a slug.
 *
 * @remarks
 * - `"UUID"` - a canonical UUID identifier.
 * - `"SLUG"` - a human-readable, URL-friendly identifier.
 */
export type ValueTypes = "UUID" | "SLUG";
