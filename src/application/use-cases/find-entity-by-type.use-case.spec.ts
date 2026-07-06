import type { ICanFind, ICanFindBy } from "@/domain/types/repositories";
import {
	makeTestEntity,
	type TestEntity,
	type TestEntityDTO,
} from "@/test-helpers/test-entity";
import { generateUUID } from "@roastery/beans/entity/helpers";
import type { t } from "@roastery/terroir";
import { ResourceNotFoundException } from "@roastery/terroir/exceptions/application";
import { describe, expect, it } from "bun:test";
import { FindEntityByTypeUseCase } from "./find-entity-by-type.use-case";

class InMemoryTestRepository
	implements ICanFind<TestEntity>, ICanFindBy<TestEntity>
{
	public items: TestEntity[] = [];

	public async find(id: string): Promise<TestEntity | null> {
		return this.items.find((item) => item.id === id) || null;
	}

	public async findBy<Property extends keyof t.Static<TestEntityDTO>>(
		property: Property,
		value: TestEntityDTO[Property],
	): Promise<TestEntity | null> {
		return (
			this.items.find(
				(item) =>
					(item as unknown as Record<string, unknown>)[property as string] ===
					(value as unknown),
			) || null
		);
	}
}

describe("FindEntityByTypeUseCase", () => {
	it("should find an entity by its ID (UUID)", async () => {
		const repository = new InMemoryTestRepository();
		const useCase = new FindEntityByTypeUseCase(repository);

		const entity = makeTestEntity({
			slug: "test-entity",
			name: "Test Entity",
		});

		repository.items.push(entity);

		const result = await useCase.run(entity.id, "Test Source");

		expect(result).toEqual(entity);
	});

	it("should find an entity by its SLUG", async () => {
		const repository = new InMemoryTestRepository();
		const useCase = new FindEntityByTypeUseCase(repository);

		const slug = "unique-slug-example";
		const entity = makeTestEntity({ slug, name: "Test Entity with Slug" });

		repository.items.push(entity);

		const result = await useCase.run(slug, "Test Source");

		expect(result).toEqual(entity);
	});

	it("should throw ResourceNotFoundException when entity is not found by ID", async () => {
		const repository = new InMemoryTestRepository();
		const useCase = new FindEntityByTypeUseCase(repository);

		const id = generateUUID();

		await expect(useCase.run(id, "Test Source")).rejects.toThrow(
			ResourceNotFoundException,
		);
	});

	it("should throw ResourceNotFoundException when entity is not found by SLUG", async () => {
		const repository = new InMemoryTestRepository();
		const useCase = new FindEntityByTypeUseCase(repository);

		const slug = "non-existent-slug";

		await expect(useCase.run(slug, "Test Source")).rejects.toThrow(
			ResourceNotFoundException,
		);
	});
});
