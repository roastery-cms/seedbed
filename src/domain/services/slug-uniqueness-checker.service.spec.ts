import type { ICanFindBy } from "@/domain/types/repositories";
import {
	makeTestEntity,
	type TestEntity,
	type TestEntityDTO,
} from "@/test-helpers/test-entity";
import type { t } from "@roastery/terroir";
import { describe, expect, it } from "bun:test";
import { SlugUniquenessCheckerService } from "./slug-uniqueness-checker.service";

class InMemorySlugRepository implements ICanFindBy<TestEntity> {
	public items: TestEntity[] = [];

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

		repository.items.push(makeTestEntity({ slug: "existing-slug" }));

		const result = await service.run("existing-slug");

		expect(result).toBe(false);
	});

	it("should return true for a different slug when other slugs exist", async () => {
		const repository = new InMemorySlugRepository();
		const service = new SlugUniquenessCheckerService(repository);

		repository.items.push(makeTestEntity({ slug: "taken-slug" }));

		const result = await service.run("available-slug");

		expect(result).toBe(true);
	});
});
