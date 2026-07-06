import { SlugUniquenessCheckerService } from "@/domain/services";
import type { ICanCreate, ICanFindBy } from "@/domain/types/repositories";
import {
	buildTestEntity,
	makeTestEntity,
	type TestEntity,
	type TestEntityDTO,
	type TestEntityInput,
} from "@/test-helpers/test-entity";
import type { t } from "@roastery/terroir";
import { ResourceAlreadyExistsException } from "@roastery/terroir/exceptions/application";
import { describe, expect, it } from "bun:test";
import { CreateSluggedEntityUseCase } from "./create-slugged-entity.use-case";

class InMemoryCreateRepository implements ICanCreate<TestEntity> {
	public items: TestEntity[] = [];

	public async create(data: TestEntity): Promise<void> {
		this.items.push(data);
	}
}

class InMemorySlugReader implements ICanFindBy<TestEntity> {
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

describe("CreateSluggedEntityUseCase", () => {
	it("should create the entity when the slug is unique", async () => {
		const repository = new InMemoryCreateRepository();
		const reader = new InMemorySlugReader();
		const checker = new SlugUniquenessCheckerService(reader);
		const useCase = new CreateSluggedEntityUseCase<TestEntity, TestEntityInput>(
			repository,
			checker,
			buildTestEntity,
		);

		const result = await useCase.run({ slug: "fresh-slug", name: "Fresh" });

		expect(repository.items).toHaveLength(1);
		expect(result.slug).toBe("fresh-slug");
	});

	it("should throw ResourceAlreadyExistsException when the slug is taken", async () => {
		const repository = new InMemoryCreateRepository();
		const reader = new InMemorySlugReader();
		reader.items.push(makeTestEntity({ slug: "taken-slug", name: "Existing" }));
		const checker = new SlugUniquenessCheckerService(reader);
		const useCase = new CreateSluggedEntityUseCase<TestEntity, TestEntityInput>(
			repository,
			checker,
			buildTestEntity,
		);

		await expect(
			useCase.run({ slug: "taken-slug", name: "Duplicate" }),
		).rejects.toThrow(ResourceAlreadyExistsException);

		expect(repository.items).toHaveLength(0);
	});
});
