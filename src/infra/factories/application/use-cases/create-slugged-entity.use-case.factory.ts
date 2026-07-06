import { CreateSluggedEntityUseCase } from "@/application/use-cases";
import type { SlugUniquenessCheckerService } from "@/domain/services";
import type { EntityFactory } from "@/domain/types";
import type { ICanCreate } from "@/domain/types/repositories";
import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";

/**
 * Factory for {@link CreateSluggedEntityUseCase} — wires its dependencies and returns a ready instance.
 *
 * @typeParam EntityType - The slug-bearing entity created by the use case.
 * @typeParam InputType - The create input the entity factory consumes.
 *
 * @param repository - Persistence adapter used to store the created entity.
 * @param slugUniquenessChecker - Service that rejects the input when its slug is already taken.
 * @param entityFactory - Builds a domain entity from the create input before persistence.
 * @returns A ready-to-use {@link CreateSluggedEntityUseCase} instance.
 *
 * @see {@link CreateSluggedEntityUseCase}
 */
export function makeCreateSluggedEntityUseCase<
	EntityType extends IEntity<t.TSchema> & { slug: string },
	InputType,
>(
	repository: ICanCreate<EntityType>,
	slugUniquenessChecker: SlugUniquenessCheckerService<EntityType>,
	entityFactory: EntityFactory<EntityType, InputType>,
): CreateSluggedEntityUseCase<EntityType, InputType> {
	return new CreateSluggedEntityUseCase<EntityType, InputType>(
		repository,
		slugUniquenessChecker,
		entityFactory,
	);
}
