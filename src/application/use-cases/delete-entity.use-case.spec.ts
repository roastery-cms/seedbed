import type {
	ICanDelete,
	ICanFind,
	ICanFindBy,
} from "@/domain/types/repositories";
import {
	makeTestEntity,
	type TestEntity,
	type TestEntityDTO,
} from "@/test-helpers/test-entity";
import { generateUUID } from "@roastery/beans/entity/helpers";
import type { t } from "@roastery/terroir";
import { ResourceNotFoundException } from "@roastery/terroir/exceptions/application";
import { describe, expect, it } from "bun:test";
import { DeleteEntityUseCase } from "./delete-entity.use-case";
import { FindEntityByTypeUseCase } from "./find-entity-by-type.use-case";

class InMemoryDeleteRepository
	implements
		ICanFind<TestEntity>,
		ICanFindBy<TestEntity>,
		ICanDelete<TestEntity>
{
	public items: TestEntity[] = [];

	public async find(id: string): Promise<TestEntity | null> {
		return this.items.find((item) => item.id === id) || null;
	}

	public async findBy<Property extends keyof t.Static<TestEntityDTO>>(
		property: Property,
		value: t.Static<TestEntityDTO>[Property],
	): Promise<TestEntity | null> {
		return (
			this.items.find(
				(item) =>
					(item as unknown as Record<string, unknown>)[property as string] ===
					(value as unknown),
			) || null
		);
	}

	public async delete(data: TestEntity): Promise<void> {
		this.items = this.items.filter((item) => item.id !== data.id);
	}
}

function makeUseCase(
	repository: InMemoryDeleteRepository,
): DeleteEntityUseCase<TestEntity> {
	return new DeleteEntityUseCase(
		repository,
		new FindEntityByTypeUseCase(repository),
	);
}

describe("DeleteEntityUseCase", () => {
	it("should delete the entity when found by id", async () => {
		const repository = new InMemoryDeleteRepository();
		const entity = makeTestEntity();
		repository.items.push(entity);
		const useCase = makeUseCase(repository);

		await useCase.run(entity.id, "tests");

		expect(repository.items).toHaveLength(0);
	});

	it("should delete the entity when found by slug", async () => {
		const repository = new InMemoryDeleteRepository();
		const entity = makeTestEntity();
		repository.items.push(entity);
		const useCase = makeUseCase(repository);

		await useCase.run(entity.slug, "tests");

		expect(repository.items).toHaveLength(0);
	});

	it("should throw ResourceNotFoundException when the entity does not exist", async () => {
		const repository = new InMemoryDeleteRepository();
		const useCase = makeUseCase(repository);

		await expect(useCase.run(generateUUID(), "tests")).rejects.toThrow(
			ResourceNotFoundException,
		);
	});
});
