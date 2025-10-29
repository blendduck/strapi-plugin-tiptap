import { check } from '@strapi/pack-up';
import boxen from 'boxen';
import chalk from 'chalk';


import type { CLIContext } from './types';
import type { CheckOptions } from '@strapi/pack-up';
import { run } from './run';

type ActionOptions = CheckOptions;

const action = async (opts: ActionOptions, _cmd: unknown, { cwd, logger }: CLIContext) => {
  try {
    await check({
      cwd,
      ...opts,
    });
  } catch (err) {
    logger.error(
      'There seems to be an unexpected error, try again with --debug for more information \n'
    );
    if (err instanceof Error && err.stack) {
      logger.log(
        chalk.red(
          boxen(err.stack, {
            padding: 1,
            align: 'left',
          })
        )
      );
    }
    process.exit(1);
  }
};


run(action)
