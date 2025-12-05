import { findFiles } from './utils.js';

const LOG_PATH = '/var/log';

export async function getLogFiles() {
  return findFiles(LOG_PATH);
}
