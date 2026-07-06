import type { EntityFactory } from "@/domain/types";
import type { ICanCreate, ICanFindBy } from "@/domain/types/repositories";
import { makeCreateSluggedEntityUseCase } from "@/infra/factories/application/use-cases";
import { makeSlugUniquenessCheckerService } from "@/infra/factories/domain/services";
import { type Barista, barista } from "@roastery/barista";
import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";
import { baristaResponse } from "../utils";

/**
 * Generic controller exposing `POST /` to create a slug-bearing entity,
 * responding `409` when the slug is already taken.
 *
 * @typeParam EntityType - The slug-bearing entity type produced by the repository.
 * @typeParam BodyType - Schema validating the request body.
 * @typeParam ContentType - Content schemas forwarded to the Barista instance.
 * @typeParam BasePath - Base path the returned app is mounted under.
 *
 * @param repository - Repository able to persist the entity and look it up by slug.
 * @param entityFactory - Factory that builds the entity from the validated body.
 * @param bodyDTO - Schema used to validate the request body.
 * @param responseDTO - Schema of the entity returned on `201 CREATED`.
 * @returns A Barista app exposing the `POST /` route.
 *
 * @remarks
 * The return type is pinned to {@link Barista} because the fully inferred
 * Elysia route type fails declaration emit with `TS7056`.
 *
 * @see {@link makeCreateSluggedEntityUseCase}
 * @see {@link makeSlugUniquenessCheckerService}
 */
export function createSluggedEntityController<
	const EntityType extends IEntity<t.TSchema> & { slug: string },
	const BodyType extends t.TSchema,
	const ContentType extends t.TObject<t.TProperties>[] = [],
	const BasePath extends string = "",
>(
	repository: ICanCreate<EntityType> & ICanFindBy<EntityType>,
	entityFactory: EntityFactory<EntityType, t.Static<BodyType>>,
	bodyDTO: BodyType,
	responseDTO: t.TSchema,
): Barista<ContentType, BasePath> {
	return barista<ContentType, BasePath>()
		.derive({ as: "local" }, () => ({
			createSluggedEntity: makeCreateSluggedEntityUseCase(
				repository,
				makeSlugUniquenessCheckerService(repository),
				entityFactory,
			),
		}))
		.post(
			"/",
			async ({ serve, createSluggedEntity, body }) =>
				serve("CREATED", await createSluggedEntity.run(body)),
			{
				body: bodyDTO,
				response: baristaResponse(
					{ CREATED: responseDTO },
					{ application: ["ResourceAlreadyExistsException"] },
				),
			},
		) as unknown as Barista<ContentType, BasePath>;
}
