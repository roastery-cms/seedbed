import {
	DeleteEntityUseCase,
	type FindEntityByTypeUseCase,
} from "@/application/use-cases";
import type {
	ICanDelete,
	ICanFind,
	ICanFindBy,
} from "@/domain/types/repositories";
import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";

/**
 * Factory for {@link DeleteEntityUseCase} — wires its dependencies and returns a ready instance.
 *
 * @typeParam EntityType - The entity type located and deleted by the use case.
 *
 * @param repository - Repository able to delete the resolved entity.
 * @param findEntityByType - Use case that resolves the target entity by UUID or slug before deletion.
 * @returns A ready-to-use {@link DeleteEntityUseCase} instance.
 *
 * @see {@link DeleteEntityUseCase}
 */
export function makeDeleteEntityUseCase<EntityType extends IEntity<t.TSchema>>(
	repository: ICanDelete<EntityType>,
	findEntityByType: FindEntityByTypeUseCase<
		EntityType,
		t.TSchema,
		ICanFind<EntityType> & ICanFindBy<EntityType>
	>,
): DeleteEntityUseCase<EntityType> {
	return new DeleteEntityUseCase<EntityType>(repository, findEntityByType);
}
