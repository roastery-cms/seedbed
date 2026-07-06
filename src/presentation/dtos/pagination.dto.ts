import { t } from "@roastery/terroir";

/**
 * Schema describing pagination query parameters for listing resources.
 *
 * @remarks
 * The `page` field is a 1-based page number with a minimum of 1.
 *
 * @defaultValue The `page` field defaults to 1.
 */
export const PaginationDTO = t.Object(
	{
		page: t.Number({
			description: "The page number to retrieve.",
			minimum: 1,
			default: 1,
			examples: [1],
		}),
	},
	{
		description: "Pagination options for listing resources.",
		examples: [{ page: 1 }],
	},
);

export type PaginationDTO = t.Static<typeof PaginationDTO>;
