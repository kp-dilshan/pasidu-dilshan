import { Download } from 'lucide-react';
import { T } from './language';
import type { ResumeContent } from '@/types/portfolio';

export function DownloadCv({ pdf }: { pdf: ResumeContent['approvedPdf'] }) {
  if (!pdf) return null;

  return <a className="button button-secondary" href={pdf.downloadUrl} download={pdf.filename}>
    <Download size={17} aria-hidden /><T>Download CV</T>
  </a>;
}
