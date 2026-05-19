import { motion } from "framer-motion";

const floatingItems = [
  { emoji: "🎂", size: "text-4xl", x: "10%", y: "20%", delay: 0 },
  { emoji: "🧁", size: "text-3xl", x: "80%", y: "15%", delay: 0.5 },
  { emoji: "🍰", size: "text-5xl", x: "75%", y: "70%", delay: 1 },
  { emoji: "🍪", size: "text-3xl", x: "15%", y: "75%", delay: 1.5 },
  { emoji: "🌸", size: "text-2xl", x: "50%", y: "10%", delay: 0.8 },
  { emoji: "✨", size: "text-2xl", x: "88%", y: "45%", delay: 1.2 },
  { emoji: "🎀", size: "text-3xl", x: "5%", y: "50%", delay: 0.3 },
];

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(135deg, #FDF3E7 0%, #F5E6D0 40%, #EDD9BE 100%)" }}
    >
      {floatingItems.map((item, i) => (
        <motion.div
          key={i}
          className={`absolute ${item.size} select-none pointer-events-none`}
          style={{ left: item.x, top: item.y }}
          animate={{
            y: [0, -18, 0],
            rotate: [0, 5, -5, 0],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            delay: item.delay,
            ease: "easeInOut",
          }}
        >
          {item.emoji}
        </motion.div>
      ))}

      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full opacity-20"
            style={{
              width: `${80 + i * 40}px`,
              height: `${80 + i * 40}px`,
              background: i % 2 === 0 ? "#D4956A" : "#B56576",
              left: `${(i * 17 + 5) % 90}%`,
              top: `${(i * 23 + 10) % 80}%`,
            }}
            animate={{ scale: [1, 1.15, 1], opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-block bg-[#B56576]/15 text-[#B56576] text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6 border border-[#B56576]/30"
        >
          Women-Owned Bakery-Cafe · Visakhapatnam
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-serif text-5xl md:text-7xl font-bold text-[#5C3317] mb-3 leading-tight"
        >
          Bake My Wish
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-telugu text-2xl md:text-3xl text-[#D4956A] mb-6"
        >
          బేక్ మై విష్
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="w-20 h-0.5 bg-[#D4956A] mx-auto mb-6"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-xl md:text-2xl text-[#5C3317]/70 font-serif italic mb-10"
        >
          "You Name It — We Bake It"
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="https://wa.me/919581738528?text=Hi!%20I'd%20like%20to%20order%20a%20cake"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="hero-order-cake"
            className="inline-flex items-center gap-2 bg-[#5C3317] text-[#FDF3E7] px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#B56576] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            Order a Cake
          </a>
          <button
            onClick={() => scrollTo("#contact")}
            data-testid="hero-visit-us"
            className="inline-flex items-center gap-2 bg-transparent text-[#5C3317] border-2 border-[#5C3317] px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#5C3317] hover:text-[#FDF3E7] transition-all duration-300"
          >
            Visit Us
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-12 flex justify-center gap-8 text-sm text-[#5C3317]/60"
        >
          <div className="text-center">
            <div className="font-bold text-lg text-[#5C3317]">11+</div>
            <div>Years</div>
          </div>
          <div className="w-px bg-[#D4956A]/40" />
          <div className="text-center">
            <div className="font-bold text-lg text-[#5C3317]">4.1 ⭐</div>
            <div>2,105+ Reviews</div>
          </div>
          <div className="w-px bg-[#D4956A]/40" />
          <div className="text-center">
            <div className="font-bold text-lg text-[#5C3317]">100%</div>
            <div>Handcrafted</div>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#D4956A] cursor-pointer"
        onClick={() => scrollTo("#about")}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </motion.div>
    </section>
  );
}
