import { MessageCircle } from "lucide-react";
import { useSiteData } from "./DataProvider";

export default function FloatingWhatsApp() {
  const { data } = useSiteData();
  const whatsappNum = data?.contact.whatsapp.replace(/[^0-9]/g, '') || "243897314493";
  const message = "Hello KIN Express Logistics, I would like to make an inquiry.";
  const url = `https://wa.me/${whatsappNum}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 lg:bottom-10 lg:right-10 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center animate-bounce group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={32} />
      <span className="absolute right-16 bg-white text-gray-800 text-sm py-1 px-3 rounded shadow opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none font-medium">
        Chat with us
      </span>
    </a>
  );
}
