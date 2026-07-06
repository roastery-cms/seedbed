import type {
	ICanFind,
	ICanFindBy,
	ICanUpdate,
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
import { FindEntityByTypeUseCase } from "./find-entity-by-type.use-case";
import { UpdateEntityUseCase } from "./update-entity.use-case";

class InMemoryUpdateRepository
	implements
		ICanFind<TestEntity>,
		ICanFindBy<TestEntity>,
		ICanUpdate<TestEntity>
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

	public async update(data: TestEntity): Promise<void> {
		const index = this.items.findIndex((item) => item.id === data.id);
		if (index >= 0) this.items[index] = data;
	}
}

function makeUseCase(
	repository: InMemoryUpdateRepository,
): UpdateEntityUseCase<TestEntity> {
	return new UpdateEntityUseCase(
		repository,
		new FindEntityByTypeUseCase(repository),
	);
}

describe("UpdateEntityUseCase", () => {
	it("should persist the field updates when the entity exists", async () => {
		const repository = new InMemoryUpdateRepository();
		const entity = makeTestEntity({ name: "Old Name" });
		repository.items.push(entity);
		const useCase = makeUseCase(repository);

		const result = await useCase.run(entity.id, { name: "New Name" }, "tests");

		expect(result.name).toBe("New Name");
		expect(repository.items[0]?.name).toBe("New Name");
	});

	it("should throw ResourceNotFoundException when the entity does not exist", async () => {
		const repository = new InMemoryUpdateRepository();
		const useCase = makeUseCase(repository);

		await expect(
			useCase.run(generateUUID(), { name: "New Name" }, "tests"),
		).rejects.toThrow(ResourceNotFoundException);
	});
});
