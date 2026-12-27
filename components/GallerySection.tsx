"use client";

import { Camera, ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import { site } from "@/data/site";

const { gallery } = site;

export default function GallerySection() {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const photo = index === null ? null : gallery[index];

  function move(delta: number) {
    setIndex((current) => current === null ? null :
      (current + delta + gallery.length) % gallery.length);
  }

  return (
    <section id="galeri" className="scroll-mt-24 bg-surface py-14 md:py-20">
      <ScrollReveal>
        <div className="site-width">
          <h2 className="section-heading">Saha Galerisi</h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.length ? gallery.map(({ src, alt }, i) => (
              <button
                key={src}
                type="button"
                aria-label={`Fotoğrafı büyüt: ${alt}`}
                aria-haspopup="dialog"
                className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-navy"
                onClick={(event) => {
                  trigger.current = event.currentTarget;
                  setIndex(i);
                  dialog.current?.showModal();
                }}
              >
                <Image src={src} alt={alt} fill className="object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
              </button>
            )) : (
              // TODO: Gerçek saha fotoğrafları geldiğinde yer tutucuları kaldır.
              Array.from({ length: 6 }, (_, i) => (
                <div key={i} className="flex aspect-[4/3] flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-slate-300 bg-slate-100 text-sm font-semibold text-navy">
                  <span aria-hidden="true" className="grid size-14 place-items-center rounded-full bg-white">
                    <Camera className="size-7 text-signal-hover" strokeWidth={1.75} />
                  </span>
                  Saha Fotoğrafı Eklenecek
                </div>
              ))
            )}
          </div>
        </div>
      </ScrollReveal>

      {gallery.length > 0 && (
        <dialog
          ref={dialog}
          aria-label="Saha fotoğrafları"
          className="lightbox m-auto w-[94vw] max-w-6xl bg-transparent text-white"
          onClose={() => {
            setIndex(null);
            trigger.current?.focus({ preventScroll: true });
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") move(-1);
            if (event.key === "ArrowRight") move(1);
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) dialog.current?.close();
          }}
        >
          <div className="mb-2 flex items-center justify-between px-2">
            <span aria-live="polite">{index !== null && `${index + 1} / ${gallery.length}`}</span>
            <button type="button" className="grid size-11 place-items-center" aria-label="Galeriyi kapat" onClick={() => dialog.current?.close()}>
              <X />
            </button>
          </div>
          <div
            className="relative h-[min(68dvh,72vw)] touch-pan-y"
            onTouchStart={({ touches }) => {
              start.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
            }}
            onTouchCancel={() => { start.current = null; }}
            onTouchEnd={({ changedTouches }) => {
              if (!start.current) return;
              const dx = changedTouches[0].clientX - start.current.x;
              const dy = changedTouches[0].clientY - start.current.y;
              start.current = null;
              if (Math.abs(dx) > Math.max(48, Math.abs(dy))) move(dx < 0 ? 1 : -1);
            }}
          >
            {photo && <Image key={photo.src} src={photo.src} alt={photo.alt} fill loading="eager" className="object-contain" />}
          </div>
          <div className="mt-3 flex items-center justify-center gap-4 px-2 pb-2">
            {gallery.length > 1 && (
              <button type="button" aria-label="Önceki fotoğraf" onClick={() => move(-1)} className="grid size-11 shrink-0 place-items-center rounded-full bg-navy hover:text-signal">
                <ChevronLeft />
              </button>
            )}
            <p className="grow text-center text-sm">{photo?.alt}</p>
            {gallery.length > 1 && (
              <button type="button" aria-label="Sonraki fotoğraf" onClick={() => move(1)} className="grid size-11 shrink-0 place-items-center rounded-full bg-navy hover:text-signal">
                <ChevronRight />
              </button>
            )}
          </div>
        </dialog>
      )}
    </section>
  );
}
