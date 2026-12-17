import { useTranslations } from "next-intl";
import { site } from "@/lib/site";

/** Floating WhatsApp shortcut, pinned to the bottom corner on every page. */
export function WhatsAppButton() {
  const t = useTranslations("ship");
  return (
    <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={t("whatsapp")} title={t("whatsapp")}
      className="fixed bottom-5 end-5 z-50 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_28px_-6px_rgba(0,0,0,.5)] transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:size-16">
      <svg viewBox="0 0 32 32" className="size-8 sm:size-9" fill="currentColor" aria-hidden="true"><path d="M16.02 3C8.84 3 3.02 8.82 3.02 16c0 2.3.6 4.54 1.74 6.52L3 29l6.64-1.74A12.96 12.96 0 0 0 16.02 29C23.2 29 29 23.18 29 16S23.2 3 16.02 3Zm0 23.7c-1.96 0-3.88-.53-5.55-1.52l-.4-.24-3.94 1.03 1.05-3.84-.26-.4A10.67 10.67 0 0 1 5.3 16c0-5.9 4.82-10.7 10.72-10.7S26.7 10.1 26.7 16s-4.8 10.7-10.68 10.7Zm5.87-8c-.32-.16-1.9-.94-2.2-1.05-.3-.1-.5-.16-.72.16-.22.32-.84 1.05-1.03 1.27-.19.22-.38.24-.7.08-.32-.16-1.36-.5-2.6-1.6-.96-.86-1.6-1.9-1.8-2.22-.18-.32-.02-.5.14-.66.15-.14.32-.38.48-.57.16-.19.22-.32.32-.54.1-.22.05-.4-.03-.57-.08-.16-.72-1.74-.99-2.38-.26-.63-.52-.54-.72-.55h-.6c-.22 0-.57.08-.87.4-.3.32-1.14 1.12-1.14 2.72s1.17 3.16 1.33 3.38c.16.22 2.3 3.5 5.57 4.92.78.34 1.39.54 1.86.69.78.25 1.5.21 2.06.13.63-.1 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.3-.21-.62-.37Z" /></svg>
    </a>
  );
}
