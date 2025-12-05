import fs from 'fs';

export async function deleteFiles(files) {
  for (const file of files) {
    try {
      await fs.promises.unlink(file.path);
      console.log(`Deleted: ${file.path}`);
    } catch (err) {
      console.error(`Error deleting ${file.path}: ${err.message}`);
    }
  }
}
