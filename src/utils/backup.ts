import fs from "fs/promises";
import path from "path";

/**
 * Format timestamp string YYYYMMDD_HHmmss
 */
export function getTimestamp(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");

  const year = now.getFullYear();
  const month = pad(now.getMonth() + 1);
  const day = pad(now.getDate());
  const hours = pad(now.getHours());
  const minutes = pad(now.getMinutes());
  const seconds = pad(now.getSeconds());

  return `${year}${month}${day}_${hours}${minutes}${seconds}`;
}

/**
 * Safely create a backup of a file with timestamp: <file>.<YYYYMMDD_HHmmss>.bak
 * Returns backup path if created, or null if source doesn't exist
 */
export async function createTimestampBackup(
  filePath: string
): Promise<string | null> {
  try {
    await fs.access(filePath);
  } catch {
    // File doesn't exist, nothing to back up
    return null;
  }

  const timestamp = getTimestamp();
  const backupPath = `${filePath}.${timestamp}.bak`;

  try {
    await fs.copyFile(filePath, backupPath);
    return backupPath;
  } catch (error) {
    console.warn(`[stali] Warning: Failed to create backup for ${filePath}:`, error);
    return null;
  }
}
