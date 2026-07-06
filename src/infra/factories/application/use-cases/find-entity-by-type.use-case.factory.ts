import { FindEntityByTypeUseCase } from "@/application/use-cases";
import type { ICanFind, ICanFindBy } from "@/domain/types/repositories";
import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";

/**
 * Factory for {@link FindEntityByTypeUseCase} — wires its dependencies and returns a ready instance.
 *
 * @typeParam EntityType - The entity resolved by the use case, modeled by `SchemaType`.
 * @typeParam SchemaType - The TypeBox schema describing the entity's shape.
 * @typeParam RepositoryType - The repository able to read entities both by id and by slug.
 *
 * @param repository - Repository the use case queries when resolving an entity by id or slug.
 * @returns A ready-to-use {@link FindEntityByTypeUseCase} instance.
 *
 * @see {@link FindEntityByTypeUseCase}
 */
export function makeFindEntityByTypeUseCase<
	EntityType extends IEntity<SchemaType>,
	SchemaType extends t.TSchema,
	RepositoryType extends ICanFind<EntityType> & ICanFindBy<EntityType>,
>(
	repository: RepositoryType,
): FindEntityByTypeUseCase<EntityType, SchemaType, RepositoryType> {
	return new FindEntityByTypeUseCase<EntityType, SchemaType, RepositoryType>(
		repository,
	);
}
