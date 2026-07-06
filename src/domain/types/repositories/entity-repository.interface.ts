import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";
import type { IEntityReader } from "./entity-reader.interface";
import type { IEntityWriter } from "./entity-writer.interface";

/**
 * Full CRUD repository contract — the read aggregate ({@link IEntityReader})
 * combined with the write aggregate ({@link IEntityWriter}).
 *
 * Capsules typically extend this with their entity-specific reads
 * (e.g. `findManyByType`), keeping the common surface inherited from here.
 *
 * @typeParam EntityType - The entity type this repository reads and writes.
 */
export interface IEntityRepository<EntityType extends IEntity<t.TSchema>>
	extends IEntityReader<EntityType>,
		IEntityWriter<EntityType> {}
