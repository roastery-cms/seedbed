import type {
	ICanFind,
	ICanFindBy,
	ICanUpdate,
} from "@/domain/types/repositories";
import type { EntityUpdaterInput, IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";
import type { FindEntityByTypeUseCase } from "./find-entity-by-type.use-case";
import { EntityUpdater } from "@roastery/beans/entity";

/**
 * Resolves an entity by UUID or slug, applies a partial set of field updates
 * through {@link EntityUpdater}, and persists the result.
 *
 * @typeParam EntityType - The entity type produced by the repository.
 *
 * @see {@link FindEntityByTypeUseCase}
 * @see {@link EntityUpdater}
 *
 * @example
 * ```ts
 * const useCase = new UpdateEntityUseCase(repository, findEntityByType);
 * const updated = await useCase.run(id, { title: "New title" }, "posts");
 * ```
 */
export class UpdateEntityUseCase<EntityType extends IEntity<t.TSchema>> {
	/**
	 * @param repository - Repository able to persist changes to the resolved entity.
	 * @param findEntityByType - Use case that resolves the target entity by UUID or slug before updating.
	 */
	public constructor(
		private readonly repository: ICanUpdate<EntityType>,
		private readonly findEntityByType: FindEntityByTypeUseCase<
			EntityType,
			t.TSchema,
			ICanFind<EntityType> & ICanFindBy<EntityType>
		>,
	) {}

	/**
	 * Resolves the entity by UUID or slug, applies each field in `data` via
	 * {@link EntityUpdater}, and persists the rebuilt entity.
	 *
	 * @typeParam EntryType - A partial slice of the entity's domain-content DTO
	 * describing the fields to update.
	 * @param idOrSlug - The UUID or slug of the entity to update.
	 * @param data - The fields to update, applied one at a time through `EntityUpdater`.
	 * @param sourceName - Identifier reported when the entity is not found.
	 * @returns A promise resolving to the persisted, updated entity.
	 * @throws {ResourceNotFoundException} when no entity matches `idOrSlug`.
	 */
	public async run<EntryType extends Partial<EntityUpdaterInput<EntityType>>>(
		idOrSlug: string,
		data: EntryType,
		sourceName: string,
	): Promise<EntityType> {
		const entity = await this.findEntityByType.run(idOrSlug, sourceName);

		const entityUpdater = new EntityUpdater(entity);

		const entries = Object.entries(data) as [
			keyof EntityUpdaterInput<EntityType>,
			EntityUpdaterInput<EntityType>[keyof EntityUpdaterInput<EntityType>],
		][];

		for (const [key, value] of entries) {
			entityUpdater.run(key, value);
		}

		await this.repository.update(entityUpdater.current);

		return entityUpdater.current;
	}
}
