import { EntityDTO } from "@roastery/beans/entity/dtos";
import { makeEntity } from "@roastery/beans/entity/factories";
import {
	EntityContext,
	EntityFactory as EntityFactorySymbol,
	EntitySchema,
	EntitySource,
} from "@roastery/beans/entity/symbols";
import type { IEntity } from "@roastery/beans/entity/types";
import type { IValueObjectMetadata } from "@roastery/beans/value-object/types";
import { t } from "@roastery/terroir";
import { Schema } from "@roastery/terroir/schema";

/**
 * Shared test schema — an `EntityDTO` extended with `slug` and `name` — used
 * across every use-case/service spec that needs a concrete entity fixture.
 */
export const TestEntityDTO = t.Intersect([
	EntityDTO,
	t.Object({
		slug: t.String({ description: "O slug da entidade de teste" }),
		name: t.String({ description: "O nome da entidade de teste" }),
	}),
]);

export type TestEntityDTO = typeof TestEntityDTO;

/** Domain-content input for {@link buildTestEntity} — everything but the base entity props. */
export type TestEntityInput = Omit<t.Static<TestEntityDTO>, keyof EntityDTO>;

export interface TestEntity extends IEntity<TestEntityDTO> {
	slug: string;
	name: string;
}

/**
 * Rebuilds a {@link TestEntity} from its domain content, optionally preserving
 * the base props of an already-persisted entity.
 *
 * Doubles as two things specs need: the entity's own `[EntityFactory]` (so
 * `EntityUpdater` can rebuild it) and a plain `EntityFactory` to hand to
 * `CreateEntityUseCase`/`CreateSluggedEntityUseCase` — both expect the exact
 * same `(data, initialProperties?) => EntityType` shape.
 */
export function buildTestEntity(
	data: TestEntityInput,
	initialProperties?: EntityDTO,
): TestEntity {
	return {
		...(initialProperties ?? makeEntity()),
		...data,
		...properties,
	};
}

const properties = {
	[EntityContext]: (name: string): IValueObjectMetadata => ({
		name,
		source: "",
	}),
	[EntitySchema]: Schema.make(TestEntityDTO),
	[EntitySource]: "test@test",
	[EntityFactorySymbol]: buildTestEntity,
};

/** Convenience constructor for tests: builds a fresh `TestEntity` with sensible defaults. */
export function makeTestEntity(
	overrides: Partial<Pick<TestEntity, "slug" | "name">> = {},
): TestEntity {
	return buildTestEntity({
		slug: "test-entity",
		name: "Test Entity",
		...overrides,
	});
}
