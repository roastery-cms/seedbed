import { SlugDTO, UuidDTO } from "@roastery/beans/collections/dtos";
import { t } from "@roastery/terroir";

/**
 * Query-parameter schema that accepts a resource identifier as either a UUID or a slug.
 *
 * @remarks
 * Use this DTO to validate route or query parameters where a resource may be
 * addressed by either its UUID or its human-readable slug.
 */
export const IdOrSlugDTO = t.Object(
	{
		"id-or-slug": t.Union([UuidDTO, SlugDTO], {
			description: "The unique identifier of the resource (UUID or Slug).",
			examples: ["550e8400-e29b-41d4-a716-446655440000", "my-cool-post"],
		}),
	},
	{
		description:
			"Query parameters for retrieving a resource by its UUID or slug.",
	},
);

export type IdOrSlugDTO = t.Static<typeof IdOrSlugDTO>;
