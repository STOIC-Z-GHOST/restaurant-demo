// Direct line to the host stand for groups and special requests.
//
// Rendered only when a real number / username is configured, so the page
// never links to a placeholder (a made-up wa.me number would message a
// stranger). Set in the environment:
//   NEXT_PUBLIC_WHATSAPP_NUMBER   digits only, with country code, e.g. 2519XXXXXXXX
//   NEXT_PUBLIC_TELEGRAM_USERNAME e.g. ahadu_host  (no @)
export default function HostContact() {
  const wa = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");
  const tg = (process.env.NEXT_PUBLIC_TELEGRAM_USERNAME || "").replace(/^@/, "").trim();
  if (!wa && !tg) return null;

  const pill =
    "inline-flex items-center rounded-full border border-[#3d3223] px-4 py-2 font-body text-sm text-[#d8cbb0] transition-colors duration-300 hover:border-[#c9a66b] hover:text-[#c9a66b]";
  const waText = encodeURIComponent(
    "Hi AHADU, I'd like to ask about a group booking or a special request."
  );

  return (
    <div className="flex flex-wrap gap-2 mt-3">
      {wa && (
        <a href={`https://wa.me/${wa}?text=${waText}`} target="_blank" rel="noopener noreferrer" className={pill}>
          WhatsApp the host
        </a>
      )}
      {tg && (
        <a href={`https://t.me/${tg}`} target="_blank" rel="noopener noreferrer" className={pill}>
          Telegram the host
        </a>
      )}
    </div>
  );
}
