import { generateUUID } from "@roastery/beans/entity/helpers";
import { Schema } from "@roastery/terroir/schema";
import { describe, expect, it } from "bun:test";
import { IdOrSlugDTO } from "./id-or-slug.dto";

const schema = Schema.make(IdOrSlugDTO);

describe("IdOrSlugDTO", () => {
	it("should accept a valid UUID", () => {
		const uuid = generateUUID();
		expect(schema.match({ "id-or-slug": uuid })).toBe(true);
	});

	it("should accept a valid slug", () => {
		expect(schema.match({ "id-or-slug": "my-cool-post" })).toBe(true);
	});

	it("should reject an empty string", () => {
		expect(schema.match({ "id-or-slug": "" })).toBe(false);
	});

	it("should reject a missing id-or-slug property", () => {
		expect(schema.match({})).toBe(false);
	});

	it("should reject a number value", () => {
		expect(schema.match({ "id-or-slug": 123 })).toBe(false);
	});

	it("should reject strings with spaces", () => {
		expect(schema.match({ "id-or-slug": "invalid slug" })).toBe(false);
	});
});
