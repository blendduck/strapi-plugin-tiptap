import type { Logger } from './logger';
import type { TsConfig } from './tsconfig';

export interface CommonCLIOptions {
  silent?: boolean;
  debug?: boolean;
  useNpm?: boolean;
  useYarn?: boolean;
  usePnpm?: boolean;
  install?: boolean;
}

export interface CLIContext {
  cwd: string;
  logger: Logger;
  tsconfig?: TsConfig;
}
