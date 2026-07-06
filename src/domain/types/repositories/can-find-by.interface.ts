import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";

/**
 * Contract for repositories that can fetch a single entity by an arbitrary
 * property/value pair.
 *
 * @typeParam EntityType - The entity type this repository reads.
 * @typeParam SchemaType - The TypeBox schema describing the entity's shape;
 * derived from `EntityType` by default, so consumers usually supply only
 * `EntityType`.
 */
export interface ICanFindBy<
	EntityType extends IEntity<t.TSchema>,
	SchemaType extends t.TSchema = EntityType extends IEntity<infer Schema>
		? Schema
		: never,
> {
	/**
	 * Fetches the first entity whose `property` equals `value`.
	 *
	 * @typeParam Property - A key of the entity's schema to match against.
	 * @param property - The property to filter on.
	 * @param value - The value that `property` must equal.
	 * @returns A promise resolving to the matching entity, or `null` when no
	 * entity matches.
	 */
	findBy<Property extends keyof t.Static<SchemaType>>(
		property: Property,
		value: t.Static<SchemaType>[Property],
	): Promise<EntityType | null>;
}
