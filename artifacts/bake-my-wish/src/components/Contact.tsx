import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Clock, UtensilsCrossed, ShoppingBag, Truck } from "lucide-react";

const services = [
  { icon: UtensilsCrossed, label: "Dine-in" },
  { icon: ShoppingBag, label: "Takeaway" },
  { icon: Truck, label: "No-contact delivery" },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-20 px-4 bg-[#FDF3E7]">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#B56576] mb-3">Find Us</span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#5C3317] mb-4">Visit Us</h2>
          <div className="w-16 h-0.5 bg-[#D4956A] mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-white/70 border border-[#E8C5A0] rounded-2xl p-6 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#E8C5A0] rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#5C3317]" />
                </div>
                <div>
                  <div className="font-semibold text-[#5C3317] mb-1">Address</div>
                  <p className="text-[#5C3317]/70 text-sm leading-relaxed">
                    149 Main Road, Opp NCC Canteen,<br />
                    Lawsons Bay Colony,<br />
                    Visakhapatnam, AP 530017
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#E8C5A0] rounded-full flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#5C3317]" />
                </div>
                <div>
                  <div className="font-semibold text-[#5C3317] mb-1">Phone</div>
                  <a
                    href="tel:+919581738528"
                    data-testid="link-phone"
                    className="text-[#D4956A] hover:text-[#5C3317] transition-colors font-medium"
                  >
                    095817 38528
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#E8C5A0] rounded-full flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-[#5C3317]" />
                </div>
                <div>
                  <div className="font-semibold text-[#5C3317] mb-1">Hours</div>
                  <p className="text-[#5C3317]/70 text-sm">Open daily · Closes 10 PM</p>
                </div>
              </div>
            </div>

            <div className="bg-white/70 border border-[#E8C5A0] rounded-2xl p-6">
              <h3 className="font-semibold text-[#5C3317] mb-4">We Offer</h3>
              <div className="flex gap-4">
                {services.map((s) => (
                  <div key={s.label} className="flex flex-col items-center gap-2 flex-1 text-center">
                    <div className="w-12 h-12 bg-[#E8C5A0]/60 rounded-full flex items-center justify-center">
                      <s.icon className="w-5 h-5 text-[#5C3317]" />
                    </div>
                    <span className="text-xs font-medium text-[#5C3317]/80">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href="https://wa.me/919581738528?text=Hi%20Bake%20My%20Wish!%20I'd%20like%20to%20place%20an%20order."
              target="_blank"
              rel="noopener noreferrer"
              data-testid="button-whatsapp-contact"
              className="flex items-center justify-center gap-3 w-full bg-[#25D366] hover:bg-[#20b858] text-white font-semibold py-4 rounded-2xl transition-all duration-300 hover:shadow-lg text-lg"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
              </svg>
              Order on WhatsApp
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="rounded-2xl overflow-hidden border border-[#E8C5A0] shadow-md h-96 md:h-full min-h-80"
          >
            <iframe
              title="Bake My Wish Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3800.6329474637065!2d83.31850731534!3d17.72311098773!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a395b1485c55555%3A0xa5398f5da5f7afa0!2sLawsons%20Bay%20Colony%2C%20Visakhapatnam%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              data-testid="map-iframe"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
