import {
	type FindEntityByTypeUseCase,
	UpdateEntityUseCase,
} from "@/application/use-cases";
import type {
	ICanFind,
	ICanFindBy,
	ICanUpdate,
} from "@/domain/types/repositories";
import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";

/**
 * Factory for {@link UpdateEntityUseCase} — wires its dependencies and returns a ready instance.
 *
 * @typeParam EntityType - The entity type located and updated by the use case.
 *
 * @param repository - Repository able to persist changes to the resolved entity.
 * @param findEntityByType - Use case that confirms the entity still exists before persisting changes.
 * @returns A ready-to-use {@link UpdateEntityUseCase} instance.
 *
 * @see {@link UpdateEntityUseCase}
 */
export function makeUpdateEntityUseCase<EntityType extends IEntity<t.TSchema>>(
	repository: ICanUpdate<EntityType>,
	findEntityByType: FindEntityByTypeUseCase<
		EntityType,
		t.TSchema,
		ICanFind<EntityType> & ICanFindBy<EntityType>
	>,
): UpdateEntityUseCase<EntityType> {
	return new UpdateEntityUseCase<EntityType>(repository, findEntityByType);
}
