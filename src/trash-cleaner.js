import os from 'os';
import path from 'path';
import { findFiles } from './utils.js';

const TRASH_PATH = path.join(os.homedir(), '.local', 'share', 'Trash');

export async function getTrashFiles() {
  return findFiles(TRASH_PATH);
}
