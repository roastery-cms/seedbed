import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";

export interface ICanReadId<
	SchemaType extends t.TSchema,
	EntityType extends IEntity<SchemaType>,
> {
	findById(id: string): Promise<EntityType | null>;
}
