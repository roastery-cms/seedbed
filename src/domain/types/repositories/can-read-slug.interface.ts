import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";

export interface ICanReadSlug<
	SchemaType extends t.TSchema,
	EntityType extends IEntity<SchemaType>,
> {
	findBySlug(slug: string): Promise<EntityType | null>;
}
