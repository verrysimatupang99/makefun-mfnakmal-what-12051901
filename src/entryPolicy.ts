export function assertValidEntry(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 140 || text.trim().length === 0) {
    throw new Error(`entry.txt must contain 1 to 140 non-whitespace characters; got ${length}`);
  }
}
