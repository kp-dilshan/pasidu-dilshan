export function Brand({ name }: { name: string }) {
  return (
    <a href="#home" className="brand" aria-label={`${name} — Home`}>
      <span className="monogram" aria-hidden>PD<span>K</span></span>
      <span className="brand-name" aria-hidden>{name}</span>
    </a>
  );
}
