import { t } from "@roastery/terroir";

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
