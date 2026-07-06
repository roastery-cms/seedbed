import type { ICanFindBy } from "@/domain/types/repositories";
import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";

/**
 * Checks whether a slug is not yet taken by any existing entity.
 *
 * @typeParam EntityType - The entity type that owns the slug being checked.
 *
 * @see {@link ICanFindBy}
 *
 * @example
 * ```ts
 * const checker = new SlugUniquenessCheckerService(reader);
 * const isUnique = await checker.run("my-slug");
 * ```
 */
export class SlugUniquenessCheckerService<
	EntityType extends IEntity<t.TSchema>,
> {
	/**
	 * Creates a new slug uniqueness checker.
	 *
	 * @param reader - Source used to look up entities by slug.
	 */
	public constructor(private readonly reader: ICanFindBy<EntityType>) {}

	/**
	 * Verifies whether the given slug is still available.
	 *
	 * @param slug - The slug to verify.
	 * @returns A promise resolving to a boolean.
	 *
	 * @remarks
	 * `true` means the slug is unique (no existing entity uses it); `false`
	 * means it is already taken.
	 */
	public async run(slug: string): Promise<boolean> {
		return !(await this.reader.findBy("slug" as never, slug as never));
	}
}
