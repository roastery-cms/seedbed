import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";

/**
 * Contract for repositories that can persist a new entity.
 *
 * @typeParam EntityType - The entity type this repository creates.
 */
export interface ICanCreate<EntityType extends IEntity<t.TSchema>> {
	/**
	 * Persists a new entity.
	 *
	 * @param data - The fully-formed entity to store.
	 * @returns A promise that resolves once the entity has been persisted.
	 */
	create(data: EntityType): Promise<void>;
}
