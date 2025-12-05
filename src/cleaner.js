import { getAptFiles } from './apt-cleaner.js';
import { getCacheFiles } from './cache-cleaner.js';
import { getLogFiles } from './log-cleaner.js';
import { getTempFiles } from './temp-cleaner.js';
import { getTrashFiles } from './trash-cleaner.js';

export async function getCleanableFiles() {
  const [aptFiles, cacheFiles, logFiles, tempFiles, trashFiles] =
    await Promise.all([
      getAptFiles().then((files) =>
        files.map((f) => ({ ...f, type: 'Apt Cache' }))
      ),
      getCacheFiles().then((files) =>
        files.map((f) => ({ ...f, type: 'User Cache' }))
      ),
      getLogFiles().then((files) =>
        files.map((f) => ({ ...f, type: 'System Logs' }))
      ),
      getTempFiles().then((files) =>
        files.map((f) => ({ ...f, type: 'Temporary Files' }))
      ),
      getTrashFiles().then((files) =>
        files.map((f) => ({ ...f, type: 'Trash' }))
      ),
    ]);

  return [
    ...aptFiles,
    ...cacheFiles,
    ...logFiles,
    ...tempFiles,
    ...trashFiles,
  ];
}
