import { useTranslation } from "react-i18next";
import { MessageCircle } from "lucide-react";

import { useContent } from "@/lib/content";
import { trackContact } from "@/lib/tracking";

/**
 * Floating WhatsApp shortcut, visible on every page. Most visitors arrive on a
 * phone from Instagram or an ad; without it, booking meant scrolling to the
 * footer or filling in the contact form first.
 */
export function WhatsAppButton() {
  const { t } = useTranslation();
  const content = useContent();
  const phone = (content.business.whatsapp || "").replace(/[^\d]/g, "");
  if (!phone) return null;

  const href = `https://wa.me/${phone}?text=${encodeURIComponent(t("common.whatsappMessage"))}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackContact}
      aria-label={t("common.whatsappFloat")}
      className="group fixed bottom-5 right-5 z-[60] flex items-center rounded-full bg-gold px-4 py-4 text-base shadow-lg hover:bg-beige transition-transform duration-300 hover:scale-[1.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:bottom-8 lg:right-8"
    >
      <MessageCircle aria-hidden className="h-6 w-6" strokeWidth={1.6} />
    </a>
  );
}
