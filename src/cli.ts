#!/usr/bin/env node
import { Command } from 'commander';
import { join } from 'path';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import chalk from 'chalk';

import { scanRepository } from './scanner.js';
import { generateAgentsMd, mergeAgentsMd } from './generator/generate-agents-md.js';
import { auditAgentsMd, formatAuditResult } from './auditor/audit-agents-md.js';
import { fileExists, readFile, writeFile } from './utils/fs.js';
import { logger, setVerbose } from './utils/logger.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Read version from package.json
let version = '0.0.0';
try {
  const pkgPath = join(__dirname, '..', 'package.json');
  const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8')) as { version: string };
  version = pkg.version;
} catch {
  // fallback
}

const AGENTS_MD = 'AGENTS.md';

const program = new Command();

program
  .name('agents-md-linter')
  .description('Make your repo understandable to AI coding agents.')
  .version(version)
  .option('-v, --verbose', 'Enable verbose output')
  .hook('preAction', (thisCommand) => {
    const opts = thisCommand.opts() as { verbose?: boolean };
    if (opts.verbose) setVerbose(true);
  });

// ─── init ────────────────────────────────────────────────────────────────────

program
  .command('init')
  .description('Scan the repository and generate a draft AGENTS.md')
  .option('-p, --path <dir>', 'Target repository path', process.cwd())
  .option('-f, --force', 'Overwrite existing AGENTS.md without prompting')
  .action(async (opts: { path: string; force: boolean }) => {
    const root = opts.path;
    const outputPath = join(root, AGENTS_MD);

    logger.header('agents-md-linter · init');
    logger.info(`Scanning repository: ${chalk.cyan(root)}`);

    const meta = scanRepository(root);
    const content = generateAgentsMd(meta);

    if (fileExists(outputPath) && !opts.force) {
      logger.warn(`${AGENTS_MD} already exists. Use --force to overwrite, or run \`fix\` to patch missing sections.`);
      process.exit(1);
    }

    writeFile(outputPath, content);
    logger.success(`Generated ${chalk.green(AGENTS_MD)}`);
    logger.blank();
    logger.info('Next steps:');
    logger.info('  1. Open AGENTS.md and fill in the TODO sections.');
    logger.info('  2. Run `agents-md-linter audit` to validate it.');
    logger.info('  3. Commit AGENTS.md to your repository.');
  });

// ─── audit ───────────────────────────────────────────────────────────────────

program
  .command('audit')
  .description('Check an existing AGENTS.md for required sections and quality issues')
  .option('-p, --path <dir>', 'Target repository path', process.cwd())
  .option('--strict', 'Exit with code 1 on warnings as well as errors')
  .action((opts: { path: string; strict: boolean }) => {
    const root = opts.path;
    const agentsMdPath = join(root, AGENTS_MD);

    logger.header('agents-md-linter · audit');

    const content = readFile(agentsMdPath);
    if (!content) {
      logger.error(`No ${AGENTS_MD} found at ${agentsMdPath}`);
      logger.info('Run `agents-md-linter init` to generate one.');
      process.exit(1);
    }

    const meta = scanRepository(root);
    const result = auditAgentsMd(content, meta);
    const output = formatAuditResult(result);

    // Print with colours
    for (const line of output.split('\n')) {
      if (line.startsWith('  ✖')) {
        console.log(chalk.red(line));
      } else if (line.startsWith('  ⚠')) {
        console.log(chalk.yellow(line));
      } else if (line.startsWith('  ℹ')) {
        console.log(chalk.cyan(line));
      } else if (line.startsWith('    →')) {
        console.log(chalk.gray(line));
      } else if (line.startsWith('✔')) {
        console.log(chalk.green(line));
      } else if (line.startsWith('✖')) {
        console.log(chalk.red(line));
      } else {
        console.log(line);
      }
    }

    const shouldFail = !result.passed || (opts.strict && result.warnings.length > 0);
    if (shouldFail) process.exit(1);
  });

// ─── fix ─────────────────────────────────────────────────────────────────────

program
  .command('fix')
  .description('Patch missing sections into an existing AGENTS.md')
  .option('-p, --path <dir>', 'Target repository path', process.cwd())
  .action((opts: { path: string }) => {
    const root = opts.path;
    const agentsMdPath = join(root, AGENTS_MD);

    logger.header('agents-md-linter · fix');

    const existing = readFile(agentsMdPath);
    if (!existing) {
      logger.warn(`No ${AGENTS_MD} found. Running init instead…`);
      const meta = scanRepository(root);
      const content = generateAgentsMd(meta);
      writeFile(agentsMdPath, content);
      logger.success(`Generated ${chalk.green(AGENTS_MD)}`);
      return;
    }

    const meta = scanRepository(root);
    const generated = generateAgentsMd(meta);
    const merged = mergeAgentsMd(existing, generated);

    if (merged === existing) {
      logger.success('AGENTS.md already contains all required sections. Nothing to fix.');
      return;
    }

    writeFile(agentsMdPath, merged);
    logger.success(`Patched ${chalk.green(AGENTS_MD)} with missing sections.`);
    logger.info('Review the additions and fill in any TODO placeholders.');
  });

// ─── print ───────────────────────────────────────────────────────────────────

program
  .command('print')
  .description('Print detected repository metadata')
  .option('-p, --path <dir>', 'Target repository path', process.cwd())
  .option('--json', 'Output as JSON')
  .action((opts: { path: string; json: boolean }) => {
    const root = opts.path;
    const meta = scanRepository(root);

    if (opts.json) {
      console.log(JSON.stringify(meta, null, 2));
      return;
    }

    logger.header('agents-md-linter · print');
    logger.blank();

    const row = (label: string, value: string) =>
      console.log(`  ${chalk.bold(label.padEnd(20))} ${chalk.cyan(value)}`);

    row('Languages', meta.languages.join(', '));
    row('Frameworks', meta.frameworks.join(', '));
    row('Package manager', meta.packageManager);
    row('Install command', meta.installCommand);
    row('Test commands', meta.test.commands.join(', ') || 'none detected');
    row('Test framework', meta.test.framework ?? 'none detected');
    row('Build commands', meta.build.commands.join(', ') || 'none detected');
    row('Build tool', meta.build.tool ?? 'none detected');
    row('Lint commands', meta.lint.commands.join(', ') || 'none detected');
    row('Lint tools', meta.lint.tools.join(', ') || 'none detected');
    row('Monorepo', meta.isMonorepo ? 'yes' : 'no');
    row('GitHub Actions', meta.hasGithubActions ? 'yes' : 'no');
    row('Security files', meta.security.detectedFiles.join(', ') || 'none');
    row('.env in .gitignore', meta.security.hasDotenvInGitignore ? 'yes' : 'no');
    logger.blank();
  });

program.parse(process.argv);
