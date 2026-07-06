import { t } from "@roastery/terroir";

/**
 * Builds a schema describing the standard shape of an exception response.
 *
 * The returned schema documents the error payload returned to API consumers,
 * pre-filling the `name` and `layer` example fields so that generated API docs
 * reflect the specific exception being described.
 *
 * @param name - The exception class name (e.g. `"InvalidPropertyException"`).
 * @param layer - The architectural layer where the exception originates
 * (e.g. `"domain"`, `"application"`, `"presentation"`).
 * @returns A {@link t.TSchema} describing the exception response payload.
 *
 * @example
 * ```ts
 * const schema = generateExceptionDTO("InvalidPropertyException", "domain");
 * ```
 */
export function generateExceptionDTO(name: string, layer: string): t.TSchema {
	return t.Object(
		{
			message: t.String({
				description: "Human-readable description of what went wrong.",
			}),
			name: t.String({
				description: "The exception class name that was thrown.",
			}),
			source: t.String({
				description: "Identifier of the component that raised the exception.",
			}),
			layer: t.String({
				description: "The architectural layer where the exception originated.",
			}),
		},
		{
			description: "Standard payload returned when an exception occurs.",
			examples: [
				{
					message: `The property does not satisfy the constraints required by '${name}'.`,
					name,
					source: "system@example",
					layer,
				},
			],
		},
	);
}
