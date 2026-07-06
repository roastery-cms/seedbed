import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";

/**
 * Contract for repositories that can fetch a single paginated page of entities.
 *
 * @typeParam EntityType - The entity type this repository reads.
 */
export interface ICanFindMany<EntityType extends IEntity<t.TSchema>> {
	/**
	 * Fetches a single 1-based page of entities. The page size is fixed at
	 * `MAX_ITEMS_PER_QUERY`.
	 *
	 * @param page - The 1-based page number to retrieve.
	 * @returns A promise resolving to the page of entities, or an empty array
	 * when the page has no results.
	 */
	findMany(page: number): Promise<EntityType[]>;
}
