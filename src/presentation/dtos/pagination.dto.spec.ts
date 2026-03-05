import { Schema } from "@roastery/terroir/schema";
import { describe, expect, it } from "bun:test";
import { PaginationDTO } from "./pagination.dto";

const schema = Schema.make(PaginationDTO);

describe("PaginationDTO", () => {
	it("should accept a valid page number", () => {
		expect(schema.match({ page: 1 })).toBe(true);
	});

	it("should accept page numbers greater than 1", () => {
		expect(schema.match({ page: 50 })).toBe(true);
	});

	it("should reject page number 0", () => {
		expect(schema.match({ page: 0 })).toBe(false);
	});

	it("should reject negative page numbers", () => {
		expect(schema.match({ page: -1 })).toBe(false);
	});

	it("should reject non-number page values", () => {
		expect(schema.match({ page: "1" })).toBe(false);
	});

	it("should reject missing page property", () => {
		expect(schema.match({})).toBe(false);
	});
});
