'use client';

import { T } from '@/components/ui/language';


import { useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { ProjectMedia } from '@/data/projects';

export function ProjectGallery({ images }: { images: readonly ProjectMedia[] }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const start = useRef<number|null>(null);
  function step(direction: number) {
    setIndex((current) => (current + direction + images.length) % images.length);
  }

  return (
    <>
      <div className="gallery-grid">{images.map((image, i) => (
        <button className="surface gallery-tile" type="button" key={image.src}
          aria-label={`Enlarge image: ${image.alt}`} onClick={(event) => {
            trigger.current = event.currentTarget;
            setIndex(i);
            dialog.current?.showModal();
          }}>
          <Image src={image.src} unoptimized={image.src.startsWith('https://')} alt={image.alt} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-contain" />
        </button>
      ))}</div>
      <dialog ref={dialog} className="surface gallery-dialog" aria-label="Project image preview"
        onClose={() => trigger.current?.focus()}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            step(event.key === 'ArrowLeft' ? -1 : 1);
          }
        }}>
        <div className="gallery-toolbar">
          <span aria-live="polite">{index + 1} / {images.length}</span>
          <button className="button button-icon" type="button" aria-label="Close preview" onClick={() => dialog.current?.close()}><X size={19} /></button>
        </div>
        <figure onTouchStart={(event) => { start.current = event.changedTouches[0].clientX; }}
          onTouchEnd={(event) => {
            if (start.current === null) return;
            const delta = event.changedTouches[0].clientX - start.current;
            if (Math.abs(delta) > 48) step(delta < 0 ? 1 : -1);
            start.current = null;
          }}>
          <div className="gallery-enlarged">
            <Image src={images[index].src} unoptimized={images[index].src.startsWith('https://')} alt={images[index].alt} fill sizes="(min-width: 1000px) 900px, 95vw" className="object-contain" />
          </div>
          <figcaption>{images[index].alt}</figcaption>
        </figure>
        <div className="gallery-toolbar">
          <button className="button button-secondary" type="button" onClick={() => step(-1)}><ArrowLeft size={17} /><T>{"Previous"}</T></button>
          <button className="button button-secondary" type="button" onClick={() => step(1)}><T>{"Next"}</T><ArrowRight size={17} /></button>
        </div>
      </dialog>
    </>
  );
}
