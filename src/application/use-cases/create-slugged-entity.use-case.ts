import type { SlugUniquenessCheckerService } from "@/domain/services";
import type { EntityFactory } from "@/domain/types";
import type { ICanCreate } from "@/domain/types/repositories";
import { EntitySource } from "@roastery/beans/entity/symbols";
import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";
import { ResourceAlreadyExistsException } from "@roastery/terroir/exceptions/application";

/**
 * Generic use case that builds a slugged entity, verifies its slug is unique, and persists it.
 *
 * @typeParam EntityType - The entity produced by the factory and written to the repository;
 * constrained by `& { slug: string }` since only slugged entities use this use case.
 * @typeParam InputType - The create input the entity factory consumes.
 *
 * @see {@link SlugUniquenessCheckerService}
 *
 * @example
 * ```ts
 * const useCase = new CreateSluggedEntityUseCase(
 * 	repository,
 * 	slugUniquenessChecker,
 * 	entityFactory,
 * );
 * const entity = await useCase.run({ title: "Hello", slug: "hello" });
 * ```
 */
export class CreateSluggedEntityUseCase<
	EntityType extends IEntity<t.TSchema> & { slug: string },
	InputType,
> {
	/**
	 * @param repository - Repository able to persist newly built entities.
	 * @param slugUniquenessChecker - Service that reports whether a slug is still available.
	 * @param entityFactory - Factory that assembles an entity from its create input.
	 */
	public constructor(
		private readonly repository: ICanCreate<EntityType>,
		private readonly slugUniquenessChecker: SlugUniquenessCheckerService<EntityType>,
		private readonly entityFactory: EntityFactory<EntityType, InputType>,
	) {}

	/**
	 * Builds an entity from the given input, ensures its slug is unique, and persists it.
	 *
	 * @param data - The create input passed to the entity factory.
	 * @returns A promise resolving to the newly created entity.
	 * @throws {ResourceAlreadyExistsException} when the entity's slug is already taken.
	 */
	public async run(data: InputType): Promise<EntityType> {
		const newEntity = this.entityFactory(data);

		const isUnique = await this.slugUniquenessChecker.run(newEntity.slug);

		if (!isUnique)
			throw new ResourceAlreadyExistsException(newEntity[EntitySource]);

		await this.repository.create(newEntity);

		return newEntity;
	}
}
