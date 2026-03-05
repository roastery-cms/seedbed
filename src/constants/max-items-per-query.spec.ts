import { describe, expect, it } from "bun:test";
import { MAX_ITEMS_PER_QUERY } from "./max-items-per-query";

describe("MAX_ITEMS_PER_QUERY", () => {
	it("should be 14", () => {
		expect(MAX_ITEMS_PER_QUERY).toBe(14);
	});

	it("should be a positive integer", () => {
		expect(MAX_ITEMS_PER_QUERY).toBeGreaterThan(0);
		expect(Number.isInteger(MAX_ITEMS_PER_QUERY)).toBe(true);
	});
});
