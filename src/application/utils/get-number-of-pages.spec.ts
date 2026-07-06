import { describe, expect, it } from "bun:test";
import { getNumberOfPages } from "./get-number-of-pages";

describe("GetNumberOfPages", () => {
	it("should return 0 when totalItems is 0", () => {
		const result = getNumberOfPages(0, 10);
		expect(result).toBe(0);
	});

	it("should return 0 when totalItems is negative", () => {
		const result = getNumberOfPages(-5, 10);
		expect(result).toBe(0);
	});

	it("should return 1 when itemsPerPage is 0", () => {
		const result = getNumberOfPages(10, 0);
		expect(result).toBe(1);
	});

	it("should return 1 when itemsPerPage is negative", () => {
		const result = getNumberOfPages(10, -5);
		expect(result).toBe(1);
	});

	it("should calculate correct pages for exact division", () => {
		const result = getNumberOfPages(100, 10);
		expect(result).toBe(10);
	});

	it("should calculate correct pages for round up division", () => {
		const result = getNumberOfPages(101, 10);
		expect(result).toBe(11);
	});

	it("should use default itemsPerPage when not provided", () => {
		// Testing that it runs without error and returns a number
		const result = getNumberOfPages(100);
		expect(typeof result).toBe("number");
		expect(result).toBeGreaterThan(0);
	});
});
