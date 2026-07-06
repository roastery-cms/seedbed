import { MAX_ITEMS_PER_QUERY } from "@/constants";

/**
 * Computes how many pages are needed to paginate a collection.
 *
 * @param totalItems - The total number of items across the whole collection.
 * @param itemsPerPage - The maximum number of items shown on a single page.
 * @defaultValue {@link MAX_ITEMS_PER_QUERY}
 * @returns The number of pages required to display every item.
 *
 * @remarks
 * Returns `0` when `totalItems <= 0` (nothing to paginate), `1` when
 * `itemsPerPage <= 0` (all items collapse onto a single page), and otherwise
 * `Math.ceil(totalItems / itemsPerPage)`.
 *
 * @example
 * ```ts
 * getNumberOfPages(50, 10); // 5
 * ```
 */
export function getNumberOfPages(
	totalItems: number,
	itemsPerPage: number = MAX_ITEMS_PER_QUERY,
): number {
	if (totalItems <= 0) return 0;
	if (itemsPerPage <= 0) return 1;

	return Math.ceil(totalItems / itemsPerPage);
}
