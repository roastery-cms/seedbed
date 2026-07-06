import type {
	ICanFind,
	ICanFindBy,
	ICanUpdate,
} from "@/domain/types/repositories";
import {
	makeTestEntity,
	type TestEntity,
	TestEntityDTO,
} from "@/test-helpers/test-entity";
import { generateUUID } from "@roastery/beans/entity/helpers";
import { t } from "@roastery/terroir";
import { describe, expect, it } from "bun:test";
import { updateEntityController } from "./update-entity.controller";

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

const BodyDTO = t.Object({
	name: t.Optional(t.String()),
});

function makeApp(repository: InMemoryUpdateRepository) {
	return updateEntityController(repository, "tests", BodyDTO, TestEntityDTO);
}

function patchRequest(idOrSlug: string, body: unknown): Request {
	return new Request(`http://localhost/${idOrSlug}`, {
		method: "PATCH",
		headers: { "content-type": "application/json" },
		body: JSON.stringify(body),
	});
}

describe("updateEntityController", () => {
	it("should respond 200 with the updated entity when found by id", async () => {
		const repository = new InMemoryUpdateRepository();
		const entity = makeTestEntity({ name: "Old Name" });
		repository.items.push(entity);
		const app = makeApp(repository);

		const response = await app.handle(
			patchRequest(entity.id, { name: "New Name" }),
		);
		const payload = (await response.json()) as t.Static<TestEntityDTO>;

		expect(response.status).toBe(200);
		expect(payload.name).toBe("New Name");
		expect(repository.items[0]?.name).toBe("New Name");
	});

	it("should respond 200 with the updated entity when found by slug", async () => {
		const repository = new InMemoryUpdateRepository();
		const entity = makeTestEntity({ name: "Old Name" });
		repository.items.push(entity);
		const app = makeApp(repository);

		const response = await app.handle(
			patchRequest(entity.slug, { name: "New Name" }),
		);
		const payload = (await response.json()) as t.Static<TestEntityDTO>;

		expect(response.status).toBe(200);
		expect(payload.name).toBe("New Name");
		expect(repository.items[0]?.name).toBe("New Name");
	});

	it("should respond 404 when the entity does not exist", async () => {
		const repository = new InMemoryUpdateRepository();
		const app = makeApp(repository);

		const response = await app.handle(
			patchRequest(generateUUID(), { name: "New Name" }),
		);
		const payload = (await response.json()) as { name: string };

		expect(response.status).toBe(404);
		expect(payload.name).toBe("Resource Not Found");
	});
});
