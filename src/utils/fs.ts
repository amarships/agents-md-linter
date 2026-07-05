import { existsSync, readFileSync, writeFileSync, statSync } from 'fs';
import { join, resolve } from 'path';

/**
 * Resolve a path relative to the target root directory.
 */
export function resolvePath(root: string, ...parts: string[]): string {
  return resolve(join(root, ...parts));
}

/**
 * Check whether a file or directory exists at the given path.
 */
export function fileExists(filePath: string): boolean {
  return existsSync(filePath);
}

/**
 * Read a file as a UTF-8 string. Returns null if the file does not exist.
 */
export function readFile(filePath: string): string | null {
  if (!existsSync(filePath)) return null;
  try {
    return readFileSync(filePath, 'utf-8');
  } catch {
    return null;
  }
}

/**
 * Write a UTF-8 string to a file, creating it if necessary.
 */
export function writeFile(filePath: string, content: string): void {
  writeFileSync(filePath, content, 'utf-8');
}

/**
 * Check whether a path is a directory.
 */
export function isDirectory(filePath: string): boolean {
  try {
    return statSync(filePath).isDirectory();
  } catch {
    return false;
  }
}

/**
 * Check whether any of the given file names exist in the root directory.
 */
export function anyExists(root: string, files: string[]): string | null {
  for (const f of files) {
    if (existsSync(join(root, f))) return f;
  }
  return null;
}

/**
 * Read a JSON file. Returns null on failure.
 */
export function readJson<T = unknown>(filePath: string): T | null {
  const content = readFile(filePath);
  if (!content) return null;
  try {
    return JSON.parse(content) as T;
  } catch {
    return null;
  }
}
