import type {
	ICanFind,
	ICanFindBy,
	ICanUpdate,
} from "@/domain/types/repositories";
import {
	makeFindEntityByTypeUseCase,
	makeUpdateEntityUseCase,
} from "@/infra/factories/application/use-cases";
import { type Barista, barista } from "@roastery/barista";
import type { EntityUpdaterInput, IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";
import { IdOrSlugDTO } from "../dtos";
import { baristaResponse } from "../utils";

/**
 * Generic controller exposing `PATCH /:id-or-slug` to apply a partial set of
 * field updates to an entity resolved by UUID or slug.
 *
 * @typeParam EntityType - The entity type produced by the repository.
 * @typeParam BodyType - Schema validating the partial-update request body.
 * @typeParam ContentType - Content schemas forwarded to the Barista instance.
 * @typeParam BasePath - Base path the returned app is mounted under.
 *
 * @param repository - Repository able to resolve the entity by id or slug and persist changes to it.
 * @param sourceName - Identifier reported when the entity is not found.
 * @param bodyDTO - Schema used to validate the request body.
 * @param responseDTO - Schema of the updated entity returned on `200 OK`.
 * @returns A Barista app exposing the `PATCH /:id-or-slug` route.
 *
 * @remarks
 * The return type is pinned to {@link Barista} because the fully inferred
 * Elysia route type fails declaration emit with `TS7056`.
 *
 * @see {@link makeUpdateEntityUseCase}
 */
export function updateEntityController<
	const EntityType extends IEntity<t.TSchema>,
	const BodyType extends t.TSchema,
	const ContentType extends t.TObject<t.TProperties>[] = [],
	const BasePath extends string = "",
>(
	repository: ICanUpdate<EntityType> &
		ICanFind<EntityType> &
		ICanFindBy<EntityType>,
	sourceName: string,
	bodyDTO: BodyType,
	responseDTO: t.TSchema,
): Barista<ContentType, BasePath> {
	return barista<ContentType, BasePath>()
		.derive({ as: "local" }, () => ({
			updateEntity: makeUpdateEntityUseCase(
				repository,
				makeFindEntityByTypeUseCase(repository),
			),
		}))
		.patch(
			"/:id-or-slug",
			async ({
				serve,
				updateEntity,
				body,
				params: { "id-or-slug": idOrSlug },
			}) =>
				serve(
					"OK",
					await updateEntity.run(
						idOrSlug,
						body as Partial<EntityUpdaterInput<EntityType>>,
						sourceName,
					),
				),
			{
				params: IdOrSlugDTO,
				body: bodyDTO,
				response: baristaResponse(
					{ OK: responseDTO },
					{ application: ["ResourceNotFoundException"] },
				),
			},
		) as unknown as Barista<ContentType, BasePath>;
}
