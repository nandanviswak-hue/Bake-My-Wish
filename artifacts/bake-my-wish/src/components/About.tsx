import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const highlights = [
  { icon: "🎂", title: "Live Baking Experience", desc: "Watch our bakers craft magic right in front of you" },
  { icon: "🌿", title: "Cozy Outdoor Seating", desc: "Wooden seating surrounded by lush creeping plants" },
  { icon: "💗", title: "Women-Owned", desc: "A passion project turned beloved community spot" },
  { icon: "⭐", title: "Community Loved", desc: "4.1 stars across 2,105+ heartfelt Google reviews" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 px-4 bg-[#FDF3E7]">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#B56576] mb-3">Our Story</span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#5C3317] mb-4">More Than a Bakery</h2>
          <div className="w-16 h-0.5 bg-[#D4956A] mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              <div className="bg-[#E8C5A0]/40 rounded-3xl p-8 border border-[#D4956A]/20">
                <div className="text-6xl mb-4">🏡</div>
                <h3 className="font-serif text-2xl text-[#5C3317] mb-4">
                  11+ Years of Baking Joy in Lawsons Bay
                </h3>
                <p className="text-[#5C3317]/70 leading-relaxed mb-4">
                  Nestled in the heart of Lawsons Bay Colony, Visakhapatnam, Bake My Wish began as a heartfelt passion project — and grew into one of Vizag's most cherished bakery-cafés.
                </p>
                <p className="text-[#5C3317]/70 leading-relaxed">
                  Every cake is crafted with love, every pastry tells a story, and every visit feels like coming home. Since July 2017, we've been GST-registered and proud to serve our beautiful community.
                </p>
              </div>
              <div className="absolute -top-3 -right-3 bg-[#B56576] text-white text-xs font-bold px-3 py-1.5 rounded-full">
                Women-Owned 💗
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <blockquote className="mb-8">
              <div className="text-5xl text-[#D4956A] font-serif leading-none mb-2">"</div>
              <p className="font-serif text-xl md:text-2xl text-[#5C3317] italic leading-relaxed">
                It's not just another bakery — it's an experience you'd love every day.
              </p>
              <footer className="mt-4 text-sm text-[#5C3317]/50 font-medium">— A Happy Customer</footer>
            </blockquote>

            <div className="space-y-3">
              {[
                "Eggless options available on all cakes",
                "Custom & themed cake specialists",
                "Café bites, drinks & bento cakes",
                "Open daily until 10 PM",
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-3 text-[#5C3317]/80"
                >
                  <div className="w-2 h-2 rounded-full bg-[#D4956A] shrink-0" />
                  {item}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
              className="bg-white/60 border border-[#E8C5A0] rounded-2xl p-5 text-center hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-3xl mb-2">{h.icon}</div>
              <div className="font-semibold text-[#5C3317] text-sm mb-1">{h.title}</div>
              <div className="text-[#5C3317]/60 text-xs leading-relaxed">{h.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
