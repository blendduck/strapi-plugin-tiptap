import { createLogger } from "./logger";
import path from 'path';

export const run = (command: any) => {
  const logger = createLogger();
  const cwd = path.resolve(__dirname, '..');
  command({}, {}, {
    logger,
    cwd,
  })
}
