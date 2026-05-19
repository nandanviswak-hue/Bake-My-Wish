import { motion } from "framer-motion";

const quickLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Custom Orders", href: "#custom-order" },
  { label: "About Us", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit Us", href: "#contact" },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#5C3317] text-[#FDF3E7] pt-14 pb-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="mb-4">
              <div className="font-serif text-2xl font-bold mb-1">Bake My Wish</div>
              <div className="font-telugu text-[#D4956A] text-lg">బేక్ మై విష్</div>
            </div>
            <p className="text-[#E8C5A0]/70 text-sm leading-relaxed mb-4">
              "You Name It — We Bake It"
            </p>
            <div className="inline-flex items-center gap-2 bg-[#B56576]/30 border border-[#B56576]/40 rounded-full px-4 py-2 text-sm font-semibold text-[#E8C5A0]">
              Women-Owned Business 💗
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-[#D4956A] mb-4 text-sm tracking-wider uppercase">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    data-testid={`footer-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-[#E8C5A0]/70 hover:text-[#FDF3E7] transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[#D4956A] mb-4 text-sm tracking-wider uppercase">Connect With Us</h3>
            <div className="space-y-3 mb-6">
              <a
                href="tel:+919581738528"
                data-testid="footer-phone"
                className="flex items-center gap-2 text-[#E8C5A0]/70 hover:text-[#FDF3E7] transition-colors text-sm"
              >
                📞 095817 38528
              </a>
              <a
                href="https://wa.me/919581738528"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-whatsapp"
                className="flex items-center gap-2 text-[#E8C5A0]/70 hover:text-[#25D366] transition-colors text-sm"
              >
                💬 WhatsApp Orders
              </a>
              <div className="text-[#E8C5A0]/70 text-sm">
                📍 149 Main Road, Lawsons Bay Colony, Vizag
              </div>
              <div className="text-[#E8C5A0]/70 text-sm">
                🕙 Open daily · Closes 10 PM
              </div>
            </div>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/bakemywish_vizag"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-instagram"
                className="w-9 h-9 rounded-full bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045] flex items-center justify-center hover:opacity-90 transition-opacity"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
              <a
                href="https://wa.me/919581738528"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-whatsapp-icon"
                className="w-9 h-9 rounded-full bg-[#25D366] flex items-center justify-center hover:opacity-90 transition-opacity"
                aria-label="WhatsApp"
              >
                <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#FDF3E7]/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#E8C5A0]/50">
          <p>© {new Date().getFullYear()} Bake My Wish · GST Registered since July 2017 · Lawsons Bay Colony, Visakhapatnam</p>
          <p>Made with 💗 in Vizag</p>
        </div>
      </div>
    </footer>
  );
}
