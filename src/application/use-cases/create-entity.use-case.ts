import type { EntityFactory } from "@/domain/types";
import type { ICanCreate } from "@/domain/types/repositories";
import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";

/**
 * Generic use case that builds an entity from its create input via a factory and persists it.
 *
 * @typeParam EntityType - The entity produced by the factory and written to the repository.
 * @typeParam InputType - The create input the entity factory consumes.
 *
 * @example
 * ```ts
 * const useCase = new CreateEntityUseCase(repository, entityFactory);
 * const entity = await useCase.run({ title: "Hello" });
 * ```
 */
export class CreateEntityUseCase<
	EntityType extends IEntity<t.TSchema>,
	InputType,
> {
	/**
	 * @param repository - Repository able to persist newly built entities.
	 * @param entityFactory - Factory that assembles an entity from its create input.
	 */
	public constructor(
		private readonly repository: ICanCreate<EntityType>,
		private readonly entityFactory: EntityFactory<EntityType, InputType>,
	) {}

	/**
	 * Builds an entity from the given input and persists it.
	 *
	 * @param data - The create input passed to the entity factory.
	 * @returns A promise resolving to the newly created entity.
	 */
	public async run(data: InputType): Promise<EntityType> {
		const newEntity = this.entityFactory(data);

		await this.repository.create(newEntity);

		return newEntity;
	}
}
