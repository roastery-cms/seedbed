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
import { describe, expect, it } from "bun:test";
import { deleteEntityController } from "./delete-entity.controller";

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

function makeApp(repository: InMemoryDeleteRepository) {
	return deleteEntityController(repository, "tests");
}

function deleteRequest(idOrSlug: string): Request {
	return new Request(`http://localhost/${idOrSlug}`, { method: "DELETE" });
}

describe("deleteEntityController", () => {
	it("should respond 204 with an empty body when found by id", async () => {
		const repository = new InMemoryDeleteRepository();
		const entity = makeTestEntity();
		repository.items.push(entity);
		const app = makeApp(repository);

		const response = await app.handle(deleteRequest(entity.id));

		expect(response.status).toBe(204);
		expect(await response.text()).toBe("");
		expect(repository.items).toHaveLength(0);
	});

	it("should respond 204 with an empty body when found by slug", async () => {
		const repository = new InMemoryDeleteRepository();
		const entity = makeTestEntity();
		repository.items.push(entity);
		const app = makeApp(repository);

		const response = await app.handle(deleteRequest(entity.slug));

		expect(response.status).toBe(204);
		expect(repository.items).toHaveLength(0);
	});

	it("should respond 404 when the entity does not exist", async () => {
		const repository = new InMemoryDeleteRepository();
		const app = makeApp(repository);

		const response = await app.handle(deleteRequest(generateUUID()));
		const payload = (await response.json()) as { name: string };

		expect(response.status).toBe(404);
		expect(payload.name).toBe("Resource Not Found");
	});
});
