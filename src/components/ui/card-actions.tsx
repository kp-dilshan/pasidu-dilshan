'use client';

import { useState } from 'react';
import { T, useTranslate } from './language';

export function CardActions({ portfolioUrl }: { portfolioUrl: string }) {
  const [status, setStatus] = useState('');
  const t = useTranslate();

  async function copy() {
    if (!navigator.clipboard) { setStatus('Copy the link shown below.'); return; }
    try { await navigator.clipboard.writeText(portfolioUrl); setStatus('Portfolio link copied.'); }
    catch { setStatus('Copy the link shown below.'); }
  }

  async function share() {
    if (!navigator.share) { await copy(); return; }
    try { await navigator.share({ title: 'Pasidu Dilshan Kariyawasam', url: portfolioUrl }); }
    catch (error) { if (!(error instanceof DOMException && error.name === 'AbortError')) await copy(); }
  }

  return (
    <>
      <div className="project-actions">
        <button type="button" className="button button-primary" onClick={share}><T>Share profile</T></button>
        <button type="button" className="button button-secondary" onClick={copy}><T>Copy portfolio link</T></button>
        <a className="button button-secondary" href="/card/contact" download="pasidu-dilshan.vcf"><T>Download contact card</T></a>
      </div>
      <p role="status">{t(status)}</p>
    </>
  );
}
