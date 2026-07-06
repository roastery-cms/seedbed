import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";

/**
 * Contract for repositories that can persist changes to an existing entity.
 *
 * @typeParam EntityType - The entity type this repository updates.
 */
export interface ICanUpdate<EntityType extends IEntity<t.TSchema>> {
	/**
	 * Persists the current state of an existing entity.
	 *
	 * @param data - The mutated entity whose state should be stored.
	 * @returns A promise that resolves once the changes are persisted; nothing is
	 * returned because the caller already holds the mutated entity.
	 */
	update(data: EntityType): Promise<void>;
}
