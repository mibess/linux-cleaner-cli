import { findFiles } from './utils.js';

const TEMP_PATHS = ['/tmp', '/var/tmp'];

export async function getTempFiles() {
  const allFiles = await Promise.all(
    TEMP_PATHS.map((p) => findFiles(p))
  );
  return allFiles.flat();
}
