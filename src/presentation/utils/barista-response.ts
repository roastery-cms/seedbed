import {
	type HttpStatusCode,
	type HttpStatusName,
	HTTP_STATUS,
} from "@roastery/barista/constants";
import type { t } from "@roastery/terroir";
import type { RoasteryExceptionKeysByLayer } from "@roastery/terroir/exceptions/types";
import { STATUS_CODE_MAP } from "@roastery/barista/packages/error-handler/constants";
import { generateExceptionDTO } from "@/presentation/dtos/utils";

/** Map of HTTP status codes or status names to their explicit response schemas. */
type Args = Partial<
	Record<HttpStatusCode | HttpStatusName, t.TSchema | undefined>
>;

/** Exceptions to document, grouped by architectural layer. */
type PossibleException<Layer extends keyof RoasteryExceptionKeysByLayer> =
	Partial<{
		[key in Layer]: Array<RoasteryExceptionKeysByLayer[key]>;
	}>;

/**
 * Builds an HTTP-status-to-schema response map for Barista route handlers.
 *
 * Used to document all possible responses of a route by combining explicitly
 * provided response schemas with auto-generated error schemas for the
 * exceptions a route may throw.
 *
 * @typeParam Layer - Exception layer key that constrains `possibleExceptions`.
 * @param args - Map of HTTP status codes (or status names such as `"OK"`/`"BadRequest"`) to their response schemas.
 * @param possibleExceptions - Exceptions to document, grouped by architectural layer; each is mapped to its HTTP status and given a generated error schema.
 * @defaultValue `{}`
 * @returns A record mapping HTTP status codes to their {@link t.TSchema} response schemas.
 *
 * @remarks
 * Status names are normalized to numeric codes via `HTTP_STATUS`; each exception
 * is resolved to its status via `STATUS_CODE_MAP` and its payload produced by
 * `generateExceptionDTO`.
 *
 * @see {@link generateExceptionDTO}
 *
 * @example
 * ```ts
 * baristaResponse({ 200: SomeSchema }, { domain: ["ResourceNotFoundException"] });
 * ```
 */
export function baristaResponse<
	const Layer extends keyof RoasteryExceptionKeysByLayer,
>(
	args: Args,
	possibleExceptions: PossibleException<Layer> = {},
): Record<number, t.TSchema> {
	const response: Record<number, t.TSchema> = {};

	Object.entries(args).forEach(([key, value]) => {
		if (!value) return;

		const httpStatus = (
			Number.isNaN(Number(key))
				? HTTP_STATUS[key as HttpStatusName]
				: Number(key)
		) as HttpStatusCode;

		response[httpStatus] = value;
	});

	const exceptionLayersKeys = Object.keys(possibleExceptions) as Array<Layer>;

	for (const exceptionLayer of exceptionLayersKeys) {
		for (const exceptionName of possibleExceptions[exceptionLayer] ?? []) {
			response[
				STATUS_CODE_MAP[exceptionLayer][exceptionName] as HttpStatusCode
			] = generateExceptionDTO(exceptionName, exceptionLayer);
		}
	}

	return response;
}
