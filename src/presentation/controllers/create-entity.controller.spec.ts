import type { ICanCreate } from "@/domain/types/repositories";
import {
	buildTestEntity,
	type TestEntity,
	TestEntityDTO,
} from "@/test-helpers/test-entity";
import { t } from "@roastery/terroir";
import { describe, expect, it } from "bun:test";
import { createEntityController } from "./create-entity.controller";

class InMemoryCreateRepository implements ICanCreate<TestEntity> {
	public items: TestEntity[] = [];

	public async create(data: TestEntity): Promise<void> {
		this.items.push(data);
	}
}

const BodyDTO = t.Object({
	slug: t.String(),
	name: t.String(),
});

function makeApp(repository: InMemoryCreateRepository) {
	return createEntityController(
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

describe("createEntityController", () => {
	it("should respond 201 with the created entity", async () => {
		const repository = new InMemoryCreateRepository();
		const app = makeApp(repository);

		const response = await app.handle(
			postRequest({ slug: "fresh-slug", name: "Fresh" }),
		);
		const payload = (await response.json()) as t.Static<TestEntityDTO>;

		expect(response.status).toBe(201);
		expect(payload.slug).toBe("fresh-slug");
		expect(payload.name).toBe("Fresh");
		expect(repository.items).toHaveLength(1);
	});

	it("should respond 422 when the body is invalid", async () => {
		const repository = new InMemoryCreateRepository();
		const app = makeApp(repository);

		const response = await app.handle(postRequest({ slug: "missing-name" }));

		expect(response.status).toBe(422);
		expect(repository.items).toHaveLength(0);
	});
});
