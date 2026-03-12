import { describe, expect, test } from "vitest";
import { Cache } from "./pokecache.js";

describe("Cache", () => {
  test("stores and retrieves values", () => {
    const cache = new Cache(1000);
    cache.add("test", "value");
    const entry = cache.get<string>("test");
    expect(entry?.val).toBe("value");
    cache.stopReapLoop();
  });

  test("reaps old entries", async () => {
    const cache = new Cache(50);
    cache.add("test", "value");
    await new Promise((resolve) => setTimeout(resolve, 120));
    const entry = cache.get<string>("test");
    expect(entry).toBeUndefined();
    cache.stopReapLoop();
  });
});
