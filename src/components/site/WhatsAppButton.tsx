import { MessageCircle } from "lucide-react";
import { SITE } from "@/data/site";

export default function WhatsAppButton() {
  const href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hi Derivative Bharat, I'd like to enquire about a heritage tour.")}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-[0_10px_30px_-10px_rgba(37,211,102,0.6)] hover:scale-110 transition"
    >
      <MessageCircle size={26} />
      <span className="absolute inset-0 rounded-full animate-ping bg-[#25D366]/30" />
    </a>
  );
}
