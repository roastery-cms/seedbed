import type { ICanReadSlug } from "@/domain/types/repositories";
import { EntityDTO } from "@roastery/beans/entity/dtos";
import {
	EntityContext,
	EntitySchema,
	EntitySource,
} from "@roastery/beans/entity/symbols";
import { makeEntity } from "@roastery/beans/entity/factories";
import type { IEntity } from "@roastery/beans/entity/types";
import type { IValueObjectMetadata } from "@roastery/beans/value-object/types";
import { t } from "@roastery/terroir";
import { Schema } from "@roastery/terroir/schema";
import { describe, expect, it } from "bun:test";
import { SlugUniquenessCheckerService } from "./slug-uniqueness-checker.service";

const TestEntityDTO = t.Intersect([
	EntityDTO,
	t.Object({
		slug: t.String({ description: "O slug da entidade de teste" }),
	}),
]);

type TestEntityDTO = typeof TestEntityDTO;

const properties = {
	[EntityContext]: (name: string): IValueObjectMetadata => ({
		name,
		source: "",
	}),
	[EntitySchema]: Schema.make(TestEntityDTO),
	[EntitySource]: "test@test",
};

interface TestEntity extends IEntity<typeof TestEntityDTO> {
	slug: string;
}

class InMemorySlugRepository
	implements ICanReadSlug<TestEntityDTO, TestEntity>
{
	public items: TestEntity[] = [];

	public async findBySlug(slug: string): Promise<TestEntity | null> {
		return this.items.find((item) => item.slug === slug) || null;
	}
}

describe("SlugUniquenessCheckerService", () => {
	it("should return true when the slug is unique", async () => {
		const repository = new InMemorySlugRepository();
		const service = new SlugUniquenessCheckerService(repository);

		const result = await service.run("unique-slug");

		expect(result).toBe(true);
	});

	it("should return false when the slug already exists", async () => {
		const repository = new InMemorySlugRepository();
		const service = new SlugUniquenessCheckerService(repository);

		const entity: TestEntity = {
			...makeEntity(),
			slug: "existing-slug",
			...properties,
		};

		repository.items.push(entity);

		const result = await service.run("existing-slug");

		expect(result).toBe(false);
	});

	it("should return true for a different slug when other slugs exist", async () => {
		const repository = new InMemorySlugRepository();
		const service = new SlugUniquenessCheckerService(repository);

		const entity: TestEntity = {
			...makeEntity(),
			slug: "taken-slug",
			...properties,
		};

		repository.items.push(entity);

		const result = await service.run("available-slug");

		expect(result).toBe(true);
	});
});
