import { MAX_ITEMS_PER_QUERY } from "@/constants";
import type { ICanCount, ICanFindMany } from "@/domain/types/repositories";
import {
	makeTestEntity,
	type TestEntity,
	TestEntityDTO,
} from "@/test-helpers/test-entity";
import type { t } from "@roastery/terroir";
import { describe, expect, it } from "bun:test";
import { findManyEntitiesController } from "./find-many-entities.controller";

class InMemoryFindManyRepository
	implements ICanFindMany<TestEntity>, ICanCount
{
	public items: TestEntity[] = [];

	public async findMany(page: number): Promise<TestEntity[]> {
		const start = MAX_ITEMS_PER_QUERY * (page - 1);
		return this.items.slice(start, start + MAX_ITEMS_PER_QUERY);
	}

	public async count(): Promise<number> {
		return this.items.length;
	}
}

function seed(repository: InMemoryFindManyRepository, total: number): void {
	for (let index = 0; index < total; index++) {
		repository.items.push(
			makeTestEntity({ slug: `slug-${index}`, name: `Name ${index}` }),
		);
	}
}

function makeApp(repository: InMemoryFindManyRepository) {
	return findManyEntitiesController(repository, TestEntityDTO);
}

describe("findManyEntitiesController", () => {
	it("should respond 200 with the requested page and total headers", async () => {
		const repository = new InMemoryFindManyRepository();
		seed(repository, 30);
		const app = makeApp(repository);

		const response = await app.handle(new Request("http://localhost/?page=1"));
		const payload = (await response.json()) as t.Static<TestEntityDTO>[];

		expect(response.status).toBe(200);
		expect(payload).toHaveLength(MAX_ITEMS_PER_QUERY);
		expect(response.headers.get("x-total-count")).toBe("30");
		expect(response.headers.get("x-total-pages")).toBe("3");
	});

	it("should default to the first page when no query is given", async () => {
		const repository = new InMemoryFindManyRepository();
		seed(repository, 30);
		const app = makeApp(repository);

		const response = await app.handle(new Request("http://localhost/"));
		const payload = (await response.json()) as t.Static<TestEntityDTO>[];

		expect(response.status).toBe(200);
		expect(payload[0]?.slug).toBe("slug-0");
	});

	it("should respond 200 with an empty page and zero totals when there are no items", async () => {
		const repository = new InMemoryFindManyRepository();
		const app = makeApp(repository);

		const response = await app.handle(new Request("http://localhost/?page=1"));
		const payload = (await response.json()) as t.Static<TestEntityDTO>[];

		expect(response.status).toBe(200);
		expect(payload).toHaveLength(0);
		expect(response.headers.get("x-total-count")).toBe("0");
		expect(response.headers.get("x-total-pages")).toBe("0");
	});
});
