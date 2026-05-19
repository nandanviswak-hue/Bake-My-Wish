import { useRef, useEffect, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";

const reviews = [
  { text: "Tasty food with good service — must try chicken tikka sandwich", author: "Ravi K.", stars: 5 },
  { text: "Veg Chilli Cheese Momos are a standout — perfectly balanced heat with a gooey cheese center", author: "Priya M.", stars: 5 },
  { text: "Belgium Hot Chocolate is deep, authentic, and easily one of the best in Vizag", author: "Ananya S.", stars: 5 },
  { text: "Beautiful custom cake for my daughter's birthday — exactly what we imagined!", author: "Deepa R.", stars: 5 },
  { text: "Such a warm and cozy ambience — the live baking experience is truly unique", author: "Karthik N.", stars: 4 },
  { text: "Best cheesecake in Vizag, hands down. The eggless version is equally divine", author: "Swathi P.", stars: 5 },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`w-4 h-4 ${i <= count ? "text-[#C9A84C]" : "text-[#E8C5A0]"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });

  const autoplay = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const interval = setInterval(autoplay, 3500);
    return () => clearInterval(interval);
  }, [emblaApi, autoplay]);

  return (
    <section id="reviews" className="py-20 px-4 bg-[#FDF3E7]">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#B56576] mb-3">Testimonials</span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#5C3317] mb-4">What People Say</h2>

          <div className="inline-flex items-center gap-3 bg-white/80 border border-[#E8C5A0] rounded-full px-6 py-3 mt-2">
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map((i) => (
                <svg key={i} className={`w-5 h-5 ${i <= 4 ? "text-[#C9A84C]" : "text-[#E8C5A0]"}`} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="font-bold text-[#5C3317] text-lg">4.1</span>
            <span className="text-[#5C3317]/60 text-sm">2,105+ Google Reviews</span>
          </div>
          <div className="w-16 h-0.5 bg-[#D4956A] mx-auto mt-6" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="overflow-hidden"
          ref={emblaRef}
        >
          <div className="flex gap-4">
            {reviews.map((review, i) => (
              <div
                key={i}
                data-testid={`review-card-${i}`}
                className="flex-none w-[280px] sm:w-[340px] bg-white/80 border border-[#E8C5A0] rounded-2xl p-6 hover:shadow-md transition-shadow duration-300"
              >
                <div className="text-3xl text-[#D4956A] font-serif leading-none mb-3">"</div>
                <p className="text-[#5C3317]/80 text-sm leading-relaxed mb-4 font-medium">{review.text}</p>
                <div className="flex items-center justify-between mt-auto pt-3 border-t border-[#E8C5A0]/60">
                  <span className="text-sm font-semibold text-[#5C3317]">{review.author}</span>
                  <StarRating count={review.stars} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
