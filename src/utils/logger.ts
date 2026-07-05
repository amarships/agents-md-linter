import chalk from 'chalk';

export type LogLevel = 'info' | 'success' | 'warn' | 'error' | 'debug';

let _verbose = false;

export function setVerbose(v: boolean): void {
  _verbose = v;
}

export const logger = {
  info(msg: string): void {
    console.log(chalk.cyan('ℹ') + '  ' + msg);
  },
  success(msg: string): void {
    console.log(chalk.green('✔') + '  ' + msg);
  },
  warn(msg: string): void {
    console.warn(chalk.yellow('⚠') + '  ' + chalk.yellow(msg));
  },
  error(msg: string): void {
    console.error(chalk.red('✖') + '  ' + chalk.red(msg));
  },
  debug(msg: string): void {
    if (_verbose) {
      console.log(chalk.gray('[debug] ' + msg));
    }
  },
  blank(): void {
    console.log('');
  },
  header(msg: string): void {
    console.log('');
    console.log(chalk.bold.white(msg));
    console.log(chalk.gray('─'.repeat(msg.length)));
  },
};
