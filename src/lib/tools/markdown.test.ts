import { describe, expect, it } from "vitest";
import { getMarkdownStats, insertMarkdownSnippet } from "./markdown";

describe("Markdown utilities", () => {
  it("computes word, character, line, and reading time stats", () => {
    const stats = getMarkdownStats("# Title\n\nHello **DevDock** world.");
    expect(stats.words).toBe(5);
    expect(stats.lines).toBe(3);
    expect(stats.readingTimeMinutes).toBe(1);
    expect(getMarkdownStats("").words).toBe(0);
  });

  it("wraps selected text or inserts placeholder cleanly", () => {
    const wrapped = insertMarkdownSnippet("Hello world", 6, 11, "**", "**");
    expect(wrapped.nextValue).toBe("Hello **world**");
    expect(wrapped.nextCursorStart).toBe(8);
    expect(wrapped.nextCursorEnd).toBe(13);

    const empty = insertMarkdownSnippet("Hello ", 6, 6, "`", "`", "code");
    expect(empty.nextValue).toBe("Hello `code`");
  });
});
