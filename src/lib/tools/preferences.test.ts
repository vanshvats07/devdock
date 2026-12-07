import { describe, expect, it } from "vitest";
import {
  parseStoredPreferences,
  recordRecentToolId,
  toggleFavoriteId,
} from "./preferences";

describe("Tool preferences utilities", () => {
  it("toggles favorite tool IDs cleanly", () => {
    expect(toggleFavoriteId([], "json-formatter")).toEqual(["json-formatter"]);
    expect(toggleFavoriteId(["json-formatter", "base64"], "json-formatter")).toEqual([
      "base64",
    ]);
  });

  it("records recent tools deduplicated with most recent first", () => {
    let recents: string[] = [];
    recents = recordRecentToolId(recents, "a", 3);
    recents = recordRecentToolId(recents, "b", 3);
    recents = recordRecentToolId(recents, "c", 3);
    recents = recordRecentToolId(recents, "a", 3);
    expect(recents).toEqual(["a", "c", "b"]);

    recents = recordRecentToolId(recents, "d", 3);
    expect(recents).toEqual(["d", "a", "c"]);
  });

  it("parses and sanitizes stored JSON preferences safely", () => {
    const valid = new Set(["json-formatter", "base64"]);
    expect(parseStoredPreferences("not-json", valid)).toEqual({
      favorites: [],
      recents: [],
    });

    const parsed = parseStoredPreferences(
      JSON.stringify({
        favorites: ["json-formatter", "unknown", "json-formatter"],
        recents: ["base64", 123, "unknown"],
      }),
      valid,
    );
    expect(parsed).toEqual({
      favorites: ["json-formatter"],
      recents: ["base64"],
    });
  });
});
