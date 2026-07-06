import { FindManyEntitiesUseCase } from "@/application/use-cases";
import type { ICanCount, ICanFindMany } from "@/domain/types/repositories";
import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";

/**
 * Factory for {@link FindManyEntitiesUseCase} — wires its dependencies and returns a ready instance.
 *
 * @typeParam EntityType - The entity type listed and counted by the use case.
 *
 * @param repository - Repository the use case queries to page through and count matching entities.
 * @returns A ready-to-use {@link FindManyEntitiesUseCase} instance.
 *
 * @see {@link FindManyEntitiesUseCase}
 */
export function makeFindManyEntitiesUseCase<
	EntityType extends IEntity<t.TSchema>,
>(
	repository: ICanFindMany<EntityType> & ICanCount,
): FindManyEntitiesUseCase<EntityType> {
	return new FindManyEntitiesUseCase<EntityType>(repository);
}
