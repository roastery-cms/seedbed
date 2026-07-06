import type {
	ICanDelete,
	ICanFind,
	ICanFindBy,
} from "@/domain/types/repositories";
import {
	makeDeleteEntityUseCase,
	makeFindEntityByTypeUseCase,
} from "@/infra/factories/application/use-cases";
import { type Barista, barista } from "@roastery/barista";
import type { IEntity } from "@roastery/beans/entity/types";
import { t } from "@roastery/terroir";
import { IdOrSlugDTO } from "../dtos";
import { baristaResponse } from "../utils";

/**
 * Generic controller exposing `DELETE /:id-or-slug` to remove an entity
 * resolved by UUID or slug, responding `204 NO_CONTENT` on success.
 *
 * @typeParam EntityType - The entity type produced by the repository.
 * @typeParam ContentType - Content schemas forwarded to the Barista instance.
 * @typeParam BasePath - Base path the returned app is mounted under.
 *
 * @param repository - Repository able to resolve the entity by id or slug and delete it.
 * @param sourceName - Identifier reported when the entity is not found.
 * @returns A Barista app exposing the `DELETE /:id-or-slug` route.
 *
 * @remarks
 * The return type is pinned to {@link Barista} because the fully inferred
 * Elysia route type fails declaration emit with `TS7056`.
 *
 * @see {@link makeDeleteEntityUseCase}
 */
export function deleteEntityController<
	const EntityType extends IEntity<t.TSchema>,
	const ContentType extends t.TObject<t.TProperties>[] = [],
	const BasePath extends string = "",
>(
	repository: ICanDelete<EntityType> &
		ICanFind<EntityType> &
		ICanFindBy<EntityType>,
	sourceName: string,
): Barista<ContentType, BasePath> {
	return barista<ContentType, BasePath>()
		.derive({ as: "local" }, () => ({
			deleteEntity: makeDeleteEntityUseCase(
				repository,
				makeFindEntityByTypeUseCase(repository),
			),
		}))
		.delete(
			"/:id-or-slug",
			async ({ serve, deleteEntity, params: { "id-or-slug": idOrSlug } }) => {
				await deleteEntity.run(idOrSlug, sourceName);

				return serve("NO_CONTENT", undefined);
			},
			{
				params: IdOrSlugDTO,
				response: baristaResponse(
					{ NO_CONTENT: t.Undefined() },
					{ application: ["ResourceNotFoundException"] },
				),
			},
		) as unknown as Barista<ContentType, BasePath>;
}
