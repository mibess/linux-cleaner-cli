import { findFiles } from './utils.js';

const APT_CACHE_PATH = '/var/cache/apt/archives';

export async function getAptFiles() {
  return findFiles(APT_CACHE_PATH);
}
