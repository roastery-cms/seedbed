import type {
	ICanDelete,
	ICanFind,
	ICanFindBy,
} from "@/domain/types/repositories";
import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";
import type { FindEntityByTypeUseCase } from "./find-entity-by-type.use-case";

/**
 * Deletes an entity resolved by UUID or slug, guarding that it exists first.
 *
 * @typeParam EntityType - The entity type produced by the repository.
 *
 * @see {@link FindEntityByTypeUseCase}
 *
 * @example
 * ```ts
 * const useCase = new DeleteEntityUseCase(repository, findEntityByType);
 * await useCase.run(id, "posts");
 * ```
 */
export class DeleteEntityUseCase<EntityType extends IEntity<t.TSchema>> {
	/**
	 * @param repository - Repository able to delete the resolved entity.
	 * @param findEntityByType - Use case that resolves the target entity by UUID or slug before deletion.
	 */
	public constructor(
		private readonly repository: ICanDelete<EntityType>,
		private readonly findEntityByType: FindEntityByTypeUseCase<
			EntityType,
			t.TSchema,
			ICanFind<EntityType> & ICanFindBy<EntityType>
		>,
	) {}

	/**
	 * Resolves the entity by UUID or slug and deletes it.
	 *
	 * @param idOrSlug - The UUID or slug of the entity to delete.
	 * @param sourceName - Identifier reported when the entity is not found.
	 * @returns A promise that resolves once the entity is deleted.
	 * @throws {ResourceNotFoundException} when no entity matches `id`.
	 */
	public async run(idOrSlug: string, sourceName: string): Promise<void> {
		const entity = await this.findEntityByType.run(idOrSlug, sourceName);

		await this.repository.delete(entity);
	}
}
