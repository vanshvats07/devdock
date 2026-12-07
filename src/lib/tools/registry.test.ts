import { describe, expect, it } from "vitest";
import {
  getToolById,
  getToolByRoute,
  getToolsByCategory,
  searchTools,
  TOOL_CATEGORIES,
  TOOLS_REGISTRY,
} from "./registry";

describe("TOOLS_REGISTRY", () => {
  it("contains all 9 unique developer tools with valid routes", () => {
    expect(TOOLS_REGISTRY).toHaveLength(9);

    const ids = new Set(TOOLS_REGISTRY.map((t) => t.id));
    const routes = new Set(TOOLS_REGISTRY.map((t) => t.route));

    expect(ids.size).toBe(9);
    expect(routes.size).toBe(9);

    for (const tool of TOOLS_REGISTRY) {
      expect(tool.route).toBe(`/tools/${tool.id}`);
      expect(tool.keywords.length).toBeGreaterThan(0);
    }
  });

  it("maps every tool to a declared category", () => {
    const categoryIds = new Set(TOOL_CATEGORIES.map((c) => c.id));
    for (const tool of TOOLS_REGISTRY) {
      expect(categoryIds.has(tool.category)).toBe(true);
    }
  });

  it("looks up tools by id and route", () => {
    expect(getToolById("json-formatter")?.name).toBe("JSON Formatter");
    expect(getToolByRoute("/tools/hash-generator")?.id).toBe("hash-generator");
    expect(getToolById("non-existent")).toBeUndefined();
  });

  it("filters tools by category and search query", () => {
    expect(getToolsByCategory("All")).toHaveLength(9);
    expect(getToolsByCategory("Encoding").map((t) => t.id)).toEqual([
      "base64",
      "url-encoder",
    ]);

    expect(searchTools("sha512").map((t) => t.id)).toEqual(["hash-generator"]);
    expect(searchTools("uuid", "Generators").map((t) => t.id)).toEqual([
      "uuid-generator",
    ]);
    expect(searchTools("uuid", "Encoding")).toEqual([]);
  });
});
