"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ZoomIn, X } from "lucide-react";

type Props = { pages?: string[]; label: string };

export function BookPages({ pages, label }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, select] = useState(0);
  if (!pages?.length) return null;
  return (
    <div className="book-pages">
      {pages.map((file, index) => (
        <button key={file} type="button" className="book-page"
          aria-label={`Enlarge ${label}, image ${index + 1} of ${pages.length}`}
          onClick={() => {
            select(index);
            dialog.current?.showModal();
            dialog.current?.querySelector("div")?.scrollTo(0, 0);
          }}>
          <Image unoptimized src={`/bee-source/${file}.webp`} alt={label}
            width={1218} height={800} />
          <span><ZoomIn size={16} aria-hidden /> Enlarge</span>
        </button>
      ))}
      <dialog ref={dialog} className="book-zoom" aria-label={label}>
        <header>
          <span>{label}</span>
          <button type="button" className="secondary-btn" onClick={() => dialog.current?.close()}>
            <X size={18} aria-hidden /> Close
          </button>
        </header>
        <div tabIndex={0}>
          <Image unoptimized src={`/bee-source/${pages[current]}.webp`} alt={label}
            width={1218} height={800} />
        </div>
      </dialog>
    </div>
  );
}
