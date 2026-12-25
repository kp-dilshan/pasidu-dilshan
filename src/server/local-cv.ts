import 'server-only';
import { stat } from 'node:fs/promises';
import { isAbsolute } from 'node:path';

export const localCvFilename = 'Pasidu_Dilshan_Kariyawasam_CV.pdf';

export async function localCvPath() {
  const path = process.env.PORTFOLIO_LOCAL_CV_PATH;
  if (process.env.NODE_ENV !== 'development' || !path || !isAbsolute(path)) return undefined;
  try {
    if ((await stat(path)).isFile()) return path;
  } catch {
    // Keep the approved managed PDF available if the local preview file is missing.
  }
}
