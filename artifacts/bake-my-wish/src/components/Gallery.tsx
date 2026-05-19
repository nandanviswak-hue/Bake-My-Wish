import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const galleryItems = [
  {
    src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80",
    alt: "Chocolate birthday cake with ganache drip",
    span: "col-span-1 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1615735487485-e52b9af610c1?w=600&q=80",
    alt: "Bento cake with floral decoration",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1593765014777-2ab8a7e0f9e5?w=600&q=80",
    alt: "Assorted cupcakes with colourful frosting",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600&q=80",
    alt: "Red velvet cake slice",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1562440499-64c9a111f713?w=600&q=80",
    alt: "Strawberry pastry",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=600&q=80",
    alt: "Cozy bakery interior with warm lighting",
    span: "col-span-2 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=600&q=80",
    alt: "Hot chocolate with cream topping",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&q=80",
    alt: "Wedding cake multi-tier",
    span: "col-span-1 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    alt: "Fresh baked cookies",
    span: "col-span-1 row-span-1",
  },
];

export default function Gallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="gallery" className="py-20 px-4" style={{ background: "linear-gradient(180deg, #F5E6D0 0%, #FDF3E7 100%)" }}>
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#B56576] mb-3">Visual Delights</span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#5C3317] mb-4">Gallery</h2>
          <p className="text-[#5C3317]/60 max-w-md mx-auto">A glimpse into our world of handcrafted cakes, pastries, and café moments</p>
          <div className="w-16 h-0.5 bg-[#D4956A] mx-auto mt-6" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="columns-2 md:columns-3 gap-4 space-y-4"
        >
          {galleryItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="break-inside-avoid rounded-2xl overflow-hidden group cursor-pointer"
              data-testid={`gallery-item-${i}`}
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ aspectRatio: i % 3 === 0 ? "3/4" : "4/3" }}
                />
                <div className="absolute inset-0 bg-[#5C3317]/0 group-hover:bg-[#5C3317]/30 transition-colors duration-300 flex items-end p-3">
                  <p className="text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow">
                    {item.alt}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-10"
        >
          <a
            href="https://www.instagram.com/bakemywish_vizag"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="gallery-instagram-link"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white px-6 py-3 rounded-full font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
            </svg>
            Follow us on Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}
