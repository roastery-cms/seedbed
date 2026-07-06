import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";

/**
 * Contract for repositories that can batch-fetch entities by a list of UUIDs.
 *
 * @typeParam EntityType - The entity type this repository reads.
 */
export interface ICanFindManyByIds<EntityType extends IEntity<t.TSchema>> {
	/**
	 * Fetches the entities matching the given ids, preserving order: the result
	 * has the same length and positions as `ids`, with `null` wherever an id has
	 * no matching entity.
	 *
	 * @param ids - The entity UUIDs to fetch.
	 * @returns A promise resolving to a position-preserving array, holding the
	 * matched entity or `null` for each requested id.
	 */
	findManyByIds(ids: string[]): Promise<Array<EntityType | null>>;
}
