import { UuidSchema } from "@roastery/beans/collections/schemas";
import type { ValueTypes } from "@/application/types/value-types";

export function detectEntry(
	value: string,
	_default: ValueTypes = "SLUG",
): ValueTypes {
	if (UuidSchema.match(value)) return "UUID";

	return _default;
}
