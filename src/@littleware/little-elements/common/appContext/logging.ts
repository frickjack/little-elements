/**
 * Define basic logging interface - stolen from bunyan:
 *     https://www.npmjs.com/package/bunyan
 */

import { Provider } from '../provider.js';
import AppContext from './appContext.js';

export interface Logger {
  fatal(info: any, msg?: string): void;
  error(info: any, msg?: string): void;
  warn(info: any, msg?: string): void;
  info(info: any, msg?: string): void;
  debug(info: any, msg?: string): void;
  trace(info: any, msg?: string): void;
}

export const configKey = 'littleware/logging';
export const aliasName = 'alias/littleware/little-elements/common/appContext/Logger';

export async function getLogger(): Promise<Logger> {
  return AppContext.get().then(
    (cx) => cx.getProvider<Logger>(aliasName),
  ).then(
    (provider: Provider<Logger>) => provider.get(),
  );
}
