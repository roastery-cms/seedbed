import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";

/**
 * Contract for repositories that can fetch an entity by its UUID.
 *
 * @typeParam EntityType - The entity type this repository reads.
 */
export interface ICanFind<EntityType extends IEntity<t.TSchema>> {
	/**
	 * Fetches the entity with the given UUID.
	 *
	 * @param id - The UUID of the target entity.
	 * @returns A promise resolving to the matching entity, or `null` when no
	 * entity has that id.
	 */
	find(id: string): Promise<EntityType | null>;
}
