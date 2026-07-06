import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";

/**
 * Contract for repositories that can remove an existing entity.
 *
 * @typeParam EntityType - The entity type this repository deletes.
 */
export interface ICanDelete<EntityType extends IEntity<t.TSchema>> {
	/**
	 * Removes an existing entity from storage.
	 *
	 * @param data - The entity to delete.
	 * @returns A promise that resolves once the entity has been removed.
	 */
	delete(data: EntityType): Promise<void>;
}
