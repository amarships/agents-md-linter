import { join } from 'path';
import { fileExists, readFile } from '../utils/fs.js';

export interface SecurityInfo {
  /** Files detected (presence only — contents are never read). */
  detectedFiles: string[];
  hasEnvExample: boolean;
  hasEnvFile: boolean;
  hasDotenvInGitignore: boolean;
  hasSecurityMd: boolean;
}

const ENV_FILE_PATTERNS = [
  '.env',
  '.env.local',
  '.env.development',
  '.env.production',
  '.env.test',
  '.env.staging',
];

const EXAMPLE_PATTERNS = ['.env.example', '.env.sample', '.env.template'];

/**
 * Detect the presence of security-related files.
 * IMPORTANT: This function only checks file existence — it never reads file contents.
 */
export function detectSecurityFiles(root: string): SecurityInfo {
  const detectedFiles: string[] = [];

  const allPatterns = [...ENV_FILE_PATTERNS, ...EXAMPLE_PATTERNS, 'SECURITY.md'];
  for (const pattern of allPatterns) {
    if (fileExists(join(root, pattern))) {
      detectedFiles.push(pattern);
    }
  }

  const hasEnvExample = EXAMPLE_PATTERNS.some((f) => fileExists(join(root, f)));
  const hasEnvFile = ENV_FILE_PATTERNS.some((f) => fileExists(join(root, f)));

  // Check if .env is mentioned in .gitignore (presence check only)
  const gitignoreContent = readFile(join(root, '.gitignore')) ?? '';
  const hasDotenvInGitignore = gitignoreContent.includes('.env');

  const hasSecurityMd = fileExists(join(root, 'SECURITY.md'));

  return {
    detectedFiles,
    hasEnvExample,
    hasEnvFile,
    hasDotenvInGitignore,
    hasSecurityMd,
  };
}
