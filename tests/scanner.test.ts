import { jest, describe, it, expect, beforeEach, afterEach } from '@jest/globals';
import { scanRepository } from '../src/scanner.js';
import * as fs from 'fs';
import { join } from 'path';

// Mock fs module
jest.mock('fs', () => ({
  ...jest.requireActual('fs'),
  existsSync: jest.fn(),
  readFileSync: jest.fn(),
  statSync: jest.fn(),
}));

describe('scanner', () => {
  beforeEach(() => {
    jest.resetAllMocks();
    (fs.statSync as jest.Mock).mockReturnValue({ isDirectory: () => true });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('detects a basic Node.js repository', () => {
    const mockExists = (p: string) => {
      if (p.endsWith('package.json')) return true;
      if (p.endsWith('package-lock.json')) return true;
      return false;
    };

    const mockRead = (p: string) => {
      if (p.endsWith('package.json')) {
        return JSON.stringify({
          dependencies: { express: '4.0.0' },
          scripts: { test: 'jest', start: 'node index.js' },
        });
      }
      return '';
    };

    (fs.existsSync as jest.Mock).mockImplementation(mockExists);
    (fs.readFileSync as jest.Mock).mockImplementation(mockRead);

    const meta = scanRepository('/mock/repo');

    expect(meta.languages).toContain('javascript');
    expect(meta.packageManager).toBe('npm');
    expect(meta.installCommand).toBe('npm install');
    expect(meta.frameworks).toContain('express');
    expect(meta.test.commands).toContain('npm test');
    expect(meta.test.framework).toBe('jest');
    expect(meta.build.commands).toContain('npm run start');
  });

  it('detects a Python Poetry repository', () => {
    const mockExists = (p: string) => {
      if (p.endsWith('pyproject.toml')) return true;
      if (p.endsWith('poetry.lock')) return true;
      return false;
    };

    const mockRead = (p: string) => {
      if (p.endsWith('pyproject.toml')) {
        return `[tool.poetry.dependencies]\nfastapi = "^0.100.0"`;
      }
      return '';
    };

    (fs.existsSync as jest.Mock).mockImplementation(mockExists);
    (fs.readFileSync as jest.Mock).mockImplementation(mockRead);

    const meta = scanRepository('/mock/repo');

    expect(meta.languages).toContain('python');
    expect(meta.packageManager).toBe('poetry');
    expect(meta.installCommand).toBe('poetry install');
    expect(meta.frameworks).toContain('fastapi');
    expect(meta.test.commands).toContain('pytest');
  });
});
