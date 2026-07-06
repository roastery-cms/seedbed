import type { ICanCreate, ICanFindBy } from "@/domain/types/repositories";
import {
	buildTestEntity,
	makeTestEntity,
	type TestEntity,
	TestEntityDTO,
} from "@/test-helpers/test-entity";
import { t } from "@roastery/terroir";
import { describe, expect, it } from "bun:test";
import { createSluggedEntityController } from "./create-slugged-entity.controller";

class InMemorySluggedRepository
	implements ICanCreate<TestEntity>, ICanFindBy<TestEntity>
{
	public items: TestEntity[] = [];

	public async create(data: TestEntity): Promise<void> {
		this.items.push(data);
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

const BodyDTO = t.Object({
	slug: t.String(),
	name: t.String(),
});

function makeApp(repository: InMemorySluggedRepository) {
	return createSluggedEntityController(
		repository,
		buildTestEntity,
		BodyDTO,
		TestEntityDTO,
	);
}

function postRequest(body: unknown): Request {
	return new Request("http://localhost/", {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify(body),
	});
}

describe("createSluggedEntityController", () => {
	it("should respond 201 with the created entity when the slug is unique", async () => {
		const repository = new InMemorySluggedRepository();
		const app = makeApp(repository);

		const response = await app.handle(
			postRequest({ slug: "fresh-slug", name: "Fresh" }),
		);
		const payload = (await response.json()) as t.Static<TestEntityDTO>;

		expect(response.status).toBe(201);
		expect(payload.slug).toBe("fresh-slug");
		expect(repository.items).toHaveLength(1);
	});

	it("should respond 409 when the slug is already taken", async () => {
		const repository = new InMemorySluggedRepository();
		repository.items.push(
			makeTestEntity({ slug: "taken-slug", name: "Existing" }),
		);
		const app = makeApp(repository);

		const response = await app.handle(
			postRequest({ slug: "taken-slug", name: "Duplicate" }),
		);
		const payload = (await response.json()) as { name: string };

		expect(response.status).toBe(409);
		expect(payload.name).toBe("Resource Already Exists");
		expect(repository.items).toHaveLength(1);
	});

	it("should respond 422 when the body is invalid", async () => {
		const repository = new InMemorySluggedRepository();
		const app = makeApp(repository);

		const response = await app.handle(postRequest({ slug: "missing-name" }));

		expect(response.status).toBe(422);
		expect(repository.items).toHaveLength(0);
	});
});
