import fs from 'fs-extra';
import path from 'path';

/**
 * Deletes files older than `keepDays` days from a folder.
 * Files from the current run are never touched, because they are new.
 * Returns how many files were deleted.
 */
export async function deleteOldFiles(folder: string, keepDays: number): Promise<number> {
  if (!(await fs.pathExists(folder))) {
    return 0;
  }

  const cutoff = Date.now() - keepDays * 24 * 60 * 60 * 1000;
  let deleted = 0;

  for (const name of await fs.readdir(folder)) {
    const fullPath = path.join(folder, name);
    const stats = await fs.stat(fullPath);
    if (stats.isFile() && stats.mtimeMs < cutoff) {
      await fs.remove(fullPath);
      deleted++;
    }
  }
  return deleted;
}
