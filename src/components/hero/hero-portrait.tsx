import Image from 'next/image';

export function HeroPortrait({ name, src }: { name: string; src: string }) {
  return (
    <div className="hero-portrait">
      <Image src={src} unoptimized={src.startsWith('https://')} alt={name} width={960} height={1200}
        sizes="(max-width: 767px) 260px, (max-width: 1100px) 360px, 440px" preload />
    </div>
  );
}
