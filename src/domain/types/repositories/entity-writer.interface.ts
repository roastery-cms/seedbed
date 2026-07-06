import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";
import type { ICanCreate } from "./can-create.interface";
import type { ICanDelete } from "./can-delete.interface";
import type { ICanUpdate } from "./can-update.interface";

/**
 * Aggregate write contract — everything a repository must expose to be a
 * complete writer: `create`, `update` and `delete`.
 *
 * Compose the granular `ICan*` contracts directly when a repository only needs
 * a subset; reach for this when it needs the full write surface.
 *
 * @typeParam EntityType - The entity type this repository writes.
 *
 * @see {@link IEntityReader}
 * @see {@link IEntityRepository}
 */
export interface IEntityWriter<EntityType extends IEntity<t.TSchema>>
	extends ICanCreate<EntityType>,
		ICanUpdate<EntityType>,
		ICanDelete<EntityType> {}
