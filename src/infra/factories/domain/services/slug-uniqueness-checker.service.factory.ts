import { SlugUniquenessCheckerService } from "@/domain/services";
import type { ICanFindBy } from "@/domain/types/repositories";
import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";

/**
 * Factory for {@link SlugUniquenessCheckerService} — wires its dependencies and returns a ready instance.
 *
 * @typeParam EntityType - The entity type that owns the slug being checked.
 *
 * @param reader - Source the service uses to look up entities by slug.
 * @returns A ready-to-use {@link SlugUniquenessCheckerService} instance.
 *
 * @see {@link SlugUniquenessCheckerService}
 */
export function makeSlugUniquenessCheckerService<
	EntityType extends IEntity<t.TSchema>,
>(reader: ICanFindBy<EntityType>): SlugUniquenessCheckerService<EntityType> {
	return new SlugUniquenessCheckerService<EntityType>(reader);
}
