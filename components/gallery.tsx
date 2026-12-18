'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Photo } from '../config/invitation';

export function Gallery({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<number | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const move = (delta: number) => setIndex(value => (value + delta + photos.length) % photos.length);
  const active = photos[index];
  if (!active) return null;

  return <>
    <div className="gallery-grid">{photos.map((photo, i) => <button className="gallery-photo" key={photo.src} type="button" onClick={event => {
      opener.current = event.currentTarget;
      setIndex(i);
      dialog.current?.showModal();
    }} aria-label={'View ' + photo.alt}>
      <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 75vw, 30vw" style={{ objectPosition: photo.position }} />
    </button>)}</div>
    <dialog ref={dialog} className="lightbox" aria-label="Invitation photo gallery" onClose={() => opener.current?.focus()} onKeyDown={event => {
      if (event.key === 'ArrowLeft') move(-1);
      if (event.key === 'ArrowRight') move(1);
    }} onClick={event => { if (event.currentTarget === event.target) dialog.current?.close(); }}>
      <button type="button" className="lightbox-close" aria-label="Close gallery" onClick={() => dialog.current?.close()}><X/></button>
      <div className="lightbox-image" onTouchStart={event => { touchStart.current = event.touches[0].clientX; }} onTouchEnd={event => {
        if (touchStart.current === null) return;
        const delta = event.changedTouches[0].clientX - touchStart.current;
        if (Math.abs(delta) > 45) move(delta < 0 ? 1 : -1);
        touchStart.current = null;
      }}>
        <Image src={active.src} alt={active.alt} fill sizes="90vw" style={{ objectPosition: active.position }}/>
      </div>
      {photos.length > 1 && <div className="lightbox-nav">
        <button type="button" aria-label="Previous photo" onClick={() => move(-1)}><ChevronLeft/></button>
        <span aria-live="polite">{index + 1} / {photos.length}</span>
        <button type="button" aria-label="Next photo" onClick={() => move(1)}><ChevronRight/></button>
      </div>}
    </dialog>
  </>;
}

