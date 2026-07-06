import { UuidSchema } from "@roastery/beans/collections/schemas";
import type { ValueTypes } from "@/application/types/value-types";

/**
 * Detects whether a string is a UUID or a slug.
 *
 * @param value - The identifier string to classify.
 * @param _default - The value returned when `value` is not a valid UUID.
 * @defaultValue "SLUG"
 * @returns {@link ValueTypes} — `"UUID"` when `value` matches a UUID, otherwise the fallback.
 *
 * @remarks
 * Validation is performed with `UuidSchema.match` from @roastery/beans.
 *
 * @example
 * ```ts
 * detectEntry("550e8400-e29b-41d4-a716-446655440000"); // "UUID"
 * detectEntry("my-post"); // "SLUG"
 * ```
 */
export function detectEntry(
	value: string,
	_default: ValueTypes = "SLUG",
): ValueTypes {
	if (UuidSchema.match(value)) return "UUID";

	return _default;
}
