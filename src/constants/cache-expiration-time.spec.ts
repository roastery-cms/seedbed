import { describe, expect, it } from "bun:test";
import { CACHE_EXPIRATION_TIME } from "./cache-expiration-time";

describe("CACHE_EXPIRATION_TIME", () => {
	it("should have SAFE equal to 1 hour in seconds", () => {
		expect(CACHE_EXPIRATION_TIME.SAFE).toBe(3600);
	});

	it("should have LOW_UPDATES equal to 24 hours in seconds", () => {
		expect(CACHE_EXPIRATION_TIME.LOW_UPDATES).toBe(86400);
	});

	it("should have HIGH_UPDATES equal to 15 minutes in seconds", () => {
		expect(CACHE_EXPIRATION_TIME.HIGH_UPDATES).toBe(900);
	});

	it("should have HIGH_UPDATES < SAFE < LOW_UPDATES", () => {
		expect(CACHE_EXPIRATION_TIME.HIGH_UPDATES).toBeLessThan(
			CACHE_EXPIRATION_TIME.SAFE,
		);
		expect(CACHE_EXPIRATION_TIME.SAFE).toBeLessThan(
			CACHE_EXPIRATION_TIME.LOW_UPDATES,
		);
	});
});
