import os from 'os';
import path from 'path';
import { findFiles } from './utils.js';

const CACHE_PATH = path.join(os.homedir(), '.cache');

export async function getCacheFiles() {
  return findFiles(CACHE_PATH);
}
