/**
 * Utilities for parsing and generating Markdown content.
 */

/**
 * Extract all H2 headings from a Markdown string.
 */
export function extractH2Headings(content: string): string[] {
  const headings: string[] = [];
  const lines = content.split('\n');
  for (const line of lines) {
    const match = line.match(/^##\s+(.+)$/);
    if (match) {
      headings.push(match[1].trim());
    }
  }
  return headings;
}

/**
 * Extract all H1 headings from a Markdown string.
 */
export function extractH1Headings(content: string): string[] {
  const headings: string[] = [];
  const lines = content.split('\n');
  for (const line of lines) {
    const match = line.match(/^#\s+(.+)$/);
    if (match) {
      headings.push(match[1].trim());
    }
  }
  return headings;
}

/**
 * Check whether a Markdown string contains a heading matching the given
 * pattern (case-insensitive substring match).
 */
export function hasHeading(content: string, pattern: string): boolean {
  const lower = pattern.toLowerCase();
  const lines = content.split('\n');
  return lines.some((line) => {
    const headingMatch = line.match(/^#{1,6}\s+(.+)$/);
    return headingMatch ? headingMatch[1].toLowerCase().includes(lower) : false;
  });
}

/**
 * Check whether a Markdown string contains a code block with the given
 * language identifier.
 */
export function hasCodeBlock(content: string, lang?: string): boolean {
  if (!lang) return /```/.test(content);
  return new RegExp('```' + lang).test(content);
}

/**
 * Count the approximate word count of a Markdown section.
 */
export function wordCount(content: string): number {
  return content
    .replace(/```[\s\S]*?```/g, '')
    .replace(/[#*`_[\]()]/g, '')
    .split(/\s+/)
    .filter(Boolean).length;
}

/**
 * Extract the text content of a specific H2 section.
 * Returns null if the section is not found.
 */
export function extractSection(content: string, heading: string): string | null {
  const lines = content.split('\n');
  let inSection = false;
  const sectionLines: string[] = [];
  const lower = heading.toLowerCase();

  for (const line of lines) {
    if (!inSection) {
      const match = line.match(/^##\s+(.+)$/);
      if (match && match[1].toLowerCase().includes(lower)) {
        inSection = true;
      }
    } else {
      if (/^##\s/.test(line)) break;
      sectionLines.push(line);
    }
  }

  return inSection ? sectionLines.join('\n').trim() : null;
}
