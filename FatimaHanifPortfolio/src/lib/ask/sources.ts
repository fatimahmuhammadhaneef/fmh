/**
 * Splits an answer into its body and the page paths on its closing "Sources:" line (ui.md §10).
 * Works on a half-streamed answer too: a partly written "Sources" line is hidden rather than flashed.
 */
export function splitAnswer(text: string): { body: string; paths: string[] } {
  const match = text.match(/(?:^|\n)[ \t]*Sources?:([^\n]*)\s*$/i);
  if (match?.index !== undefined) {
    const paths = match[1]
      .split(/[,\s]+/)
      .map((p) => p.replace(/[.;)\]]+$/, "").replace(/#.*$/, ""))
      .filter((p) => p.startsWith("/"));
    return { body: text.slice(0, match.index).trimEnd(), paths: [...new Set(paths)] };
  }
  const lastBreak = text.lastIndexOf("\n");
  const lastLine = text.slice(lastBreak + 1).trim().toLowerCase();
  if (lastLine && "sources:".startsWith(lastLine)) return { body: text.slice(0, Math.max(lastBreak, 0)).trimEnd(), paths: [] };
  return { body: text.trimEnd(), paths: [] };
}
