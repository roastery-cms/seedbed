import { generateUUID } from "@roastery/beans/entity/helpers";
import { describe, expect, it } from "bun:test";
import { detectEntry } from "./detect-entry";

describe("detectEntry", () => {
	it("should return UUID when value is a valid UUID", () => {
		const uuid = generateUUID();
		expect(detectEntry(uuid)).toBe("UUID");
	});

	it("should return SLUG when value is not a UUID", () => {
		expect(detectEntry("my-cool-slug")).toBe("SLUG");
	});

	it("should return the custom default when value is not a UUID", () => {
		expect(detectEntry("my-cool-slug", "UUID")).toBe("UUID");
	});

	it("should return SLUG as default when no default is provided", () => {
		expect(detectEntry("not-a-uuid")).toBe("SLUG");
	});

	it("should not match partial UUIDs", () => {
		expect(detectEntry("550e8400-e29b-41d4")).toBe("SLUG");
	});
});
