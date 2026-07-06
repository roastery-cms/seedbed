import type { ICanFind, ICanFindBy } from "@/domain/types/repositories";
import {
	makeTestEntity,
	type TestEntity,
	TestEntityDTO,
} from "@/test-helpers/test-entity";
import { generateUUID } from "@roastery/beans/entity/helpers";
import type { t } from "@roastery/terroir";
import { describe, expect, it } from "bun:test";
import { findEntityController } from "./find-entity.controller";

class InMemoryFindRepository
	implements ICanFind<TestEntity>, ICanFindBy<TestEntity>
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
}

function makeApp(repository: InMemoryFindRepository) {
	return findEntityController(repository, "tests", TestEntityDTO);
}

describe("findEntityController", () => {
	it("should respond 200 with the entity when found by id", async () => {
		const repository = new InMemoryFindRepository();
		const entity = makeTestEntity();
		repository.items.push(entity);
		const app = makeApp(repository);

		const response = await app.handle(
			new Request(`http://localhost/${entity.id}`),
		);
		const payload = (await response.json()) as t.Static<TestEntityDTO>;

		expect(response.status).toBe(200);
		expect(payload.id).toBe(entity.id);
	});

	it("should respond 200 with the entity when found by slug", async () => {
		const repository = new InMemoryFindRepository();
		const entity = makeTestEntity();
		repository.items.push(entity);
		const app = makeApp(repository);

		const response = await app.handle(
			new Request(`http://localhost/${entity.slug}`),
		);
		const payload = (await response.json()) as t.Static<TestEntityDTO>;

		expect(response.status).toBe(200);
		expect(payload.slug).toBe(entity.slug);
	});

	it("should respond 404 when the entity does not exist", async () => {
		const repository = new InMemoryFindRepository();
		const app = makeApp(repository);

		const response = await app.handle(
			new Request(`http://localhost/${generateUUID()}`),
		);
		const payload = (await response.json()) as { name: string };

		expect(response.status).toBe(404);
		expect(payload.name).toBe("Resource Not Found");
	});
});
