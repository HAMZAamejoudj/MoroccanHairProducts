"use client";
import Image from "next/image";
import { useState } from "react";
import { useTranslations } from "next-intl";
export function Gallery({ images, name }: { images: { src: string; w: number; h: number }[]; name: string }) {
  const t = useTranslations("a11y"); const [i, setI] = useState(0); const im = images[i]; const small = im.w < 420;
  return (
    <div>
      <div className="grid aspect-square place-items-center overflow-hidden rounded-[28px] bg-sand">
        {/* Small originals are shown close to their real size instead of being stretched. */}
        <Image key={im.src} src={im.src} alt={t("photo", { name })} width={im.w} height={im.h} priority quality={85} sizes={small ? "420px" : "(min-width:1024px) 600px, 100vw"} className={small ? "h-auto w-[min(88%,26rem)]" : "size-full object-cover"} />
      </div>
      {images.length > 1 && <div className="mt-3 flex gap-3">{images.map((x, n) => (
        <button key={x.src} type="button" onClick={() => setI(n)} aria-label={t("photoN", { name, n: n + 1 })} aria-pressed={n === i} className={`relative size-20 overflow-hidden rounded-xl bg-sand ${n === i ? "outline-2 outline-offset-2 outline-botanical" : ""}`}><Image src={x.src} alt="" fill sizes="80px" className="object-cover" /></button>))}</div>}
    </div>
  );
}
