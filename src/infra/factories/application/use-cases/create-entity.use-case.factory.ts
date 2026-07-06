import { CreateEntityUseCase } from "@/application/use-cases";
import type { EntityFactory } from "@/domain/types";
import type { ICanCreate } from "@/domain/types/repositories";
import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";

/**
 * Factory for {@link CreateEntityUseCase} — wires its dependencies and returns a ready instance.
 *
 * @typeParam EntityType - The entity created by the use case.
 * @typeParam InputType - The create input the entity factory consumes.
 *
 * @param repository - Persistence adapter used to store the created entity.
 * @param entityFactory - Builds a domain entity from the create input before persistence.
 * @returns A ready-to-use {@link CreateEntityUseCase} instance.
 *
 * @see {@link CreateEntityUseCase}
 */
export function makeCreateEntityUseCase<
	EntityType extends IEntity<t.TSchema>,
	InputType,
>(
	repository: ICanCreate<EntityType>,
	entityFactory: EntityFactory<EntityType, InputType>,
): CreateEntityUseCase<EntityType, InputType> {
	return new CreateEntityUseCase<EntityType, InputType>(
		repository,
		entityFactory,
	);
}
