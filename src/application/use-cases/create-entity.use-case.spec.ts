import type { ICanCreate } from "@/domain/types/repositories";
import {
	buildTestEntity,
	type TestEntity,
	type TestEntityInput,
} from "@/test-helpers/test-entity";
import { describe, expect, it } from "bun:test";
import { CreateEntityUseCase } from "./create-entity.use-case";

class InMemoryCreateRepository implements ICanCreate<TestEntity> {
	public items: TestEntity[] = [];

	public async create(data: TestEntity): Promise<void> {
		this.items.push(data);
	}
}

describe("CreateEntityUseCase", () => {
	it("should build the entity via the factory and persist it", async () => {
		const repository = new InMemoryCreateRepository();
		const useCase = new CreateEntityUseCase<TestEntity, TestEntityInput>(
			repository,
			buildTestEntity,
		);

		const result = await useCase.run({ slug: "my-post", name: "My Post" });

		expect(repository.items).toHaveLength(1);
		expect(repository.items[0]).toBe(result);
		expect(result.slug).toBe("my-post");
		expect(result.name).toBe("My Post");
	});

	it("should return an entity stamped with id and createdAt", async () => {
		const repository = new InMemoryCreateRepository();
		const useCase = new CreateEntityUseCase<TestEntity, TestEntityInput>(
			repository,
			buildTestEntity,
		);

		const result = await useCase.run({ slug: "another", name: "Another" });

		expect(result.id).toBeDefined();
		expect(result.createdAt).toBeDefined();
	});
});
