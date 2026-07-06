import type { ICanFind, ICanFindBy } from "@/domain/types/repositories";
import { makeFindEntityByTypeUseCase } from "@/infra/factories/application/use-cases";
import { type Barista, barista } from "@roastery/barista";
import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";
import { IdOrSlugDTO } from "../dtos";
import { baristaResponse } from "../utils";

/**
 * Generic controller exposing `GET /:id-or-slug` to fetch a single entity by
 * UUID or slug.
 *
 * @typeParam EntityType - The entity type produced by the repository.
 * @typeParam ContentType - Content schemas forwarded to the Barista instance.
 * @typeParam BasePath - Base path the returned app is mounted under.
 *
 * @param repository - Repository able to resolve the entity by id or by slug.
 * @param sourceName - Identifier reported when the entity is not found.
 * @param responseDTO - Schema of the entity returned on `200 OK`.
 * @returns A Barista app exposing the `GET /:id-or-slug` route.
 *
 * @remarks
 * The return type is pinned to {@link Barista} because the fully inferred
 * Elysia route type fails declaration emit with `TS7056`.
 *
 * @see {@link makeFindEntityByTypeUseCase}
 */
export function findEntityController<
	const EntityType extends IEntity<t.TSchema>,
	const ContentType extends t.TObject<t.TProperties>[] = [],
	const BasePath extends string = "",
>(
	repository: ICanFind<EntityType> & ICanFindBy<EntityType>,
	sourceName: string,
	responseDTO: t.TSchema,
): Barista<ContentType, BasePath> {
	return barista<ContentType, BasePath>()
		.derive({ as: "local" }, () => ({
			findEntity: makeFindEntityByTypeUseCase(repository),
		}))
		.get(
			"/:id-or-slug",
			async ({ serve, findEntity, params: { "id-or-slug": idOrSlug } }) =>
				serve("OK", await findEntity.run(idOrSlug, sourceName)),
			{
				params: IdOrSlugDTO,
				response: baristaResponse(
					{ OK: responseDTO },
					{ application: ["ResourceNotFoundException"] },
				),
			},
		) as unknown as Barista<ContentType, BasePath>;
}
