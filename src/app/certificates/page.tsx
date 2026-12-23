import { SmartRoute } from '@/components/ui/smart-route';
import { ProjectGallery } from '@/components/ui/project-gallery';
import { T } from '@/components/ui/language';
import { loadPublicContent } from '@/server/public-content';

export const metadata = { title: 'Certificates | Pasidu Dilshan' };

export default async function CertificatesPage() {
  const { certificates } = await loadPublicContent();
  const verified = certificates.filter((item) => item.visibility === 'verified');
  return <SmartRoute>
    <header className="project-route-heading"><h1><T>Certificates</T></h1>
      <p><T>Published training and participation records.</T></p></header>
    <div className="explorer-grid">
      {verified.map((item) => <article key={item.id} className="surface explorer-group">
        <h2>{item.title}</h2>
        <p>{item.issuer}</p>
        {item.issuedOn && <time dateTime={item.issuedOn}>{item.issuedOn}</time>}
        <p>{item.category} · <T>{item.status === 'completed' ? 'Course completed' : 'Published record'}</T></p>
        {item.image && (/\.pdf(?:\?|$)/i.test(item.image) ? <a href={item.image}>View certificate PDF</a> : <ProjectGallery images={[{ src: item.image, alt: item.title }]} />)}
        {item.verificationUrl && <a className="profile-text-link" href={item.verificationUrl}><T>Verify credential</T></a>}
      </article>)}
      {!verified.length && <p><T>No verified certificates are published yet.</T></p>}
    </div>
  </SmartRoute>;
}
