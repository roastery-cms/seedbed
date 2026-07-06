import type { ICountItems } from "@/application/types";
import { getNumberOfPages } from "@/application/utils";
import type { ICanCount, ICanFindMany } from "@/domain/types/repositories";
import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";

/**
 * Lists a single page of entities together with the pagination counters.
 *
 * @typeParam EntityType - The entity type produced by the repository.
 *
 * @example
 * ```ts
 * const useCase = new FindManyEntitiesUseCase(repository);
 * const { value, count, totalPages } = await useCase.run(1);
 * ```
 */
export class FindManyEntitiesUseCase<EntityType extends IEntity<t.TSchema>> {
	/**
	 * @param repository - Repository able to page through and count entities.
	 */
	public constructor(
		private readonly repository: ICanFindMany<EntityType> & ICanCount,
	) {}

	/**
	 * Resolves the requested page alongside the total item and page counts.
	 *
	 * @param page - The 1-based page number to retrieve.
	 * @returns A promise resolving to the page of entities plus `count` and
	 * `totalPages`.
	 *
	 * @remarks
	 * `totalPages` is derived from `count` via `getNumberOfPages`; the repository
	 * only reports the raw count.
	 */
	public async run(
		page: number,
	): Promise<{ value: EntityType[] } & ICountItems> {
		const count = await this.repository.count();
		const totalPages = getNumberOfPages(count);
		const value = await this.repository.findMany(page);

		return { value, count, totalPages };
	}
}
