import type { ICanCount, ICanFindMany } from "@/domain/types/repositories";
import { makeFindManyEntitiesUseCase } from "@/infra/factories/application/use-cases";
import { type Barista, barista } from "@roastery/barista";
import type { IEntity } from "@roastery/beans/entity/types";
import { t } from "@roastery/terroir";
import { PaginationDTO } from "../dtos";
import { baristaResponse } from "../utils";

/**
 * Generic controller exposing `GET /` to list entities in pages, reporting the
 * totals through the `X-Total-Count` and `X-Total-Pages` response headers.
 *
 * @typeParam EntityType - The entity type produced by the repository.
 * @typeParam ContentType - Content schemas forwarded to the Barista instance.
 * @typeParam BasePath - Base path the returned app is mounted under.
 *
 * @param repository - Repository able to list entities by page and count them.
 * @param responseDTO - Schema of a single listed entity; the route responds with an array of it on `200 OK`.
 * @returns A Barista app exposing the `GET /` route.
 *
 * @remarks
 * The return type is pinned to {@link Barista} because the fully inferred
 * Elysia route type fails declaration emit with `TS7056`.
 *
 * @see {@link makeFindManyEntitiesUseCase}
 */
export function findManyEntitiesController<
	const EntityType extends IEntity<t.TSchema>,
	const ContentType extends t.TObject<t.TProperties>[] = [],
	const BasePath extends string = "",
>(
	repository: ICanFindMany<EntityType> & ICanCount,
	responseDTO: t.TSchema,
): Barista<ContentType, BasePath> {
	return barista<ContentType, BasePath>()
		.derive({ as: "local" }, () => ({
			findManyEntities: makeFindManyEntitiesUseCase(repository),
		}))
		.get(
			"/",
			async ({ serve, findManyEntities, query: { page }, set }) => {
				const { count, totalPages, value } = await findManyEntities.run(page);

				set.headers["X-Total-Count"] = String(count);
				set.headers["X-Total-Pages"] = String(totalPages);

				return serve("OK", value);
			},
			{
				query: PaginationDTO,
				response: baristaResponse({ OK: t.Array(responseDTO) }),
			},
		) as unknown as Barista<ContentType, BasePath>;
}
