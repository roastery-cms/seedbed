import { MAX_ITEMS_PER_QUERY } from "@/constants";
import type { ICanCount, ICanFindMany } from "@/domain/types/repositories";
import { makeTestEntity, type TestEntity } from "@/test-helpers/test-entity";
import { describe, expect, it } from "bun:test";
import { FindManyEntitiesUseCase } from "./find-many-entities.use-case";

class InMemoryFindManyRepository
	implements ICanFindMany<TestEntity>, ICanCount
{
	public items: TestEntity[] = [];

	public async findMany(page: number): Promise<TestEntity[]> {
		const start = MAX_ITEMS_PER_QUERY * (page - 1);
		return this.items.slice(start, start + MAX_ITEMS_PER_QUERY);
	}

	public async count(): Promise<number> {
		return this.items.length;
	}
}

function seed(repository: InMemoryFindManyRepository, total: number): void {
	for (let index = 0; index < total; index++) {
		repository.items.push(
			makeTestEntity({ slug: `slug-${index}`, name: `Name ${index}` }),
		);
	}
}

describe("FindManyEntitiesUseCase", () => {
	it("should return the first page with count and derived totalPages", async () => {
		const repository = new InMemoryFindManyRepository();
		seed(repository, 30);
		const useCase = new FindManyEntitiesUseCase(repository);

		const result = await useCase.run(1);

		expect(result.value).toHaveLength(MAX_ITEMS_PER_QUERY);
		expect(result.count).toBe(30);
		expect(result.totalPages).toBe(3);
	});

	it("should return the trailing partial page", async () => {
		const repository = new InMemoryFindManyRepository();
		seed(repository, 20);
		const useCase = new FindManyEntitiesUseCase(repository);

		const result = await useCase.run(2);

		expect(result.value).toHaveLength(20 - MAX_ITEMS_PER_QUERY);
		expect(result.totalPages).toBe(2);
	});

	it("should return an empty page and zero totals when there are no items", async () => {
		const repository = new InMemoryFindManyRepository();
		const useCase = new FindManyEntitiesUseCase(repository);

		const result = await useCase.run(1);

		expect(result.value).toHaveLength(0);
		expect(result.count).toBe(0);
		expect(result.totalPages).toBe(0);
	});
});
