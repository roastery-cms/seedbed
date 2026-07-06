import type { ICanFind, ICanFindBy } from "@/domain/types/repositories";
import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";
import type { EntryActions } from "../types";
import { detectEntry } from "@/application/utils";
import { ResourceNotFoundException } from "@roastery/terroir/exceptions/application";

/**
 * Resolves an entity from a repository by either its UUID or its slug.
 *
 * @typeParam SchemaType - The TypeBox schema describing the entity's shape.
 * @typeParam EntityType - The entity produced by the repository, modeled by `SchemaType`.
 * @typeParam RepositoryType - The repository able to read entities both by id and by slug.
 *
 * @example
 * ```ts
 * const useCase = new FindEntityByTypeUseCase(repository);
 * const entity = await useCase.run(idOrSlug, "posts");
 * ```
 */
export class FindEntityByTypeUseCase<
	EntityType extends IEntity<SchemaType>,
	SchemaType extends t.TSchema,
	RepositoryType extends ICanFind<EntityType> & ICanFindBy<EntityType>,
> {
	/**
	 * @param repository - Repository able to read entities both by id and by slug.
	 */
	public constructor(private readonly repository: RepositoryType) {}

	/**
	 * Resolves the entity matching the given identifier.
	 *
	 * @param id - The UUID or slug of the target entity.
	 * @param sourceName - Identifier reported when the entity is not found.
	 * @returns A promise resolving to the matched entity.
	 * @throws {ResourceNotFoundException} when no entity matches the given identifier.
	 *
	 * @remarks
	 * It uses `detectEntry` to pick between `find` and `findBy`.
	 */
	public async run(id: string, sourceName: string): Promise<EntityType> {
		const actions: EntryActions<Promise<EntityType | null>> = {
			UUID: () => this.repository.find(id),
			SLUG: () => this.repository.findBy("slug" as never, id as never),
		};

		const targetEntity = await actions[detectEntry(id)]();

		if (!targetEntity) throw new ResourceNotFoundException(sourceName);

		return targetEntity;
	}
}
