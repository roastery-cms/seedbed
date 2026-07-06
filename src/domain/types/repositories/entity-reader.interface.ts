import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";
import type { ICanCount } from "./can-count.interface";
import type { ICanFind } from "./can-find.interface";
import type { ICanFindBy } from "./can-find-by.interface";
import type { ICanFindMany } from "./can-find-many.interface";
import type { ICanFindManyByIds } from "./can-find-many-by-ids.interface";

/**
 * Aggregate read contract — everything a repository must expose to be a
 * complete reader: single lookups (by id and by property), pagination, batch
 * lookup by ids, and counting.
 *
 * Compose the granular `ICan*` contracts directly when a repository only needs
 * a subset; reach for this when it needs the full read surface.
 *
 * @typeParam EntityType - The entity type this repository reads.
 *
 * @see {@link IEntityWriter}
 * @see {@link IEntityRepository}
 */
export interface IEntityReader<EntityType extends IEntity<t.TSchema>>
	extends ICanFind<EntityType>,
		ICanFindBy<EntityType>,
		ICanFindMany<EntityType>,
		ICanFindManyByIds<EntityType>,
		ICanCount {}
