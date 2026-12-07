export interface MarkdownStats {
  words: number;
  characters: number;
  lines: number;
  readingTimeMinutes: number;
}

export function getMarkdownStats(markdown: string): MarkdownStats {
  if (!markdown.trim()) {
    return {
      words: 0,
      characters: markdown.length,
      lines: markdown ? markdown.split("\n").length : 0,
      readingTimeMinutes: 0,
    };
  }

  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  const lines = markdown.split("\n").length;
  const readingTimeMinutes = Math.max(1, Math.ceil(words / 200));

  return {
    words,
    characters: markdown.length,
    lines,
    readingTimeMinutes,
  };
}

export function insertMarkdownSnippet(
  source: string,
  selectionStart: number,
  selectionEnd: number,
  prefix: string,
  suffix = "",
  placeholder = "text",
): { nextValue: string; nextCursorStart: number; nextCursorEnd: number } {
  const selected = source.slice(selectionStart, selectionEnd);
  const content = selected || placeholder;
  const inserted = `${prefix}${content}${suffix}`;
  const nextValue =
    source.slice(0, selectionStart) + inserted + source.slice(selectionEnd);
  const nextCursorStart = selectionStart + prefix.length;
  const nextCursorEnd = nextCursorStart + content.length;

  return { nextValue, nextCursorStart, nextCursorEnd };
}
