import fs from 'fs';
import path from 'path';

export async function findFiles(dir) {
  try {
    const dirents = await fs.promises.readdir(dir, { withFileTypes: true });
    const files = await Promise.all(
      dirents.map(async (dirent) => {
        const res = path.resolve(dir, dirent.name);
        if (dirent.isDirectory()) {
          return findFiles(res);
        } else {
          try {
            const stats = await fs.promises.stat(res);
            return { path: res, size: stats.size };
          } catch (err) {
            // Ignore files we can't access
            return null;
          }
        }
      })
    );
    return files.filter(Boolean).flat();
  } catch (err) {
    // Ignore if the directory doesn't exist or we can't access it
    return [];
  }
}
