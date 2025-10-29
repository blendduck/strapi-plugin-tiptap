import boxen from 'boxen';
import chalk from 'chalk';
import concurrently from 'concurrently';
import fs from 'node:fs/promises';
import path from 'node:path';
import nodemon from 'nodemon';
import { outdent } from 'outdent';

import { loadPkg, validatePkg } from './pkg';

import type { CLIContext } from './types';
import { run } from './run';

interface ActionOptions {}

const action = async (_opts: ActionOptions, _cmd: unknown, { cwd, logger }: CLIContext) => {
  try {
    const outDir = './dist';
    const extensions = 'ts,js,png,svg,gif,jpeg,css';

    const folder = path.join(cwd, outDir);

    if (!(await pathExists(folder))) {
      await fs.mkdir(folder);
    }

    const pkg = await loadPkg({ cwd, logger });
    const pkgJson = await validatePkg({ pkg });

    logger.info(
      outdent`
          Watching ${outDir} for changes to files with extensions: ${extensions}

          To use this package in Strapi, in a separate shell run:
          cd /path/to/strapi/project

          Then run one of the commands below based on the package manager used in that project:

          ## yarn
          ${chalk.greenBright(`yarn dlx yalc add --link ${pkgJson.name} && yarn install`)}

          ## npm
          ${chalk.greenBright(
            `npx yalc add ${pkgJson.name} && npx yalc link ${pkgJson.name} && npm install`
          )}
        `.trimStart()
    );

    // @ts-ignore – returning a subpart of ora is fine because the types tell us what is what.
    nodemon({
      watch: [outDir],
      ext: extensions,
      exec: 'yalc push --changed',
    });

    concurrently(['npm run watch']);

    nodemon
      .on('quit', () => {
        process.exit();
      })
      .on('restart', (files: unknown) => {
        logger.info('Found changes in files:', chalk.magentaBright(files));
        logger.info('Pushing new yalc package...');
      })
      .on('crash', () => {
        logger.error(
          'An error occurred. Make sure yalc is installed globally on your system. Exiting...'
        );

        process.exit(1);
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

/**
 * @internal
 */
const pathExists = async (filepath: string) => {
  try {
    await fs.access(filepath);
    return true;
  } catch (error) {
    return false;
  }
};


run(action)
