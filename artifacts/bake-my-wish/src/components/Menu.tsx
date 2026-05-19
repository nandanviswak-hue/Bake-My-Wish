import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Plus, Check } from "lucide-react";

const categories = [
  {
    id: "cakes",
    icon: "🎂",
    label: "Cakes",
    items: [
      { name: "Birthday Cakes", desc: "Custom designs for every celebration", tag: "Eggless Available" },
      { name: "Bento Cakes", desc: "Adorable mini cakes, perfectly personalized", tag: "Specialty" },
      { name: "Dark Chocolate Cake", desc: "Rich, intense, utterly indulgent" },
      { name: "Chocolate Fudge Cake", desc: "Decadent layers of fudgy goodness" },
      { name: "Red Velvet Cake", desc: "Classic beauty with cream cheese frosting", tag: "Eggless Available" },
      { name: "Cheesecake", desc: "Creamy, velvety, melt-in-mouth perfection", tag: "Eggless Available" },
      { name: "Wedding Cakes", desc: "Bespoke multi-tier creations for your big day", tag: "Custom" },
    ],
  },
  {
    id: "cupcakes",
    icon: "🧁",
    label: "Cupcakes & Pastries",
    items: [
      { name: "Mouse Cupcakes", desc: "Whimsical and utterly adorable", tag: "Bestseller" },
      { name: "Strawberry Cupcakes", desc: "Fresh strawberry with fluffy frosting" },
      { name: "Choco Chip Pastry", desc: "Studded with premium chocolate chips" },
      { name: "Blueberry Pastry", desc: "Tangy blueberry swirled into buttery pastry" },
      { name: "Butterscotch Pastry", desc: "Caramel-kissed layers of joy" },
      { name: "Chocolate Truffle Pastry", desc: "Intense ganache between soft sponge layers", tag: "Bestseller" },
      { name: "Cakesickles", desc: "Cake on a stick — fun meets delicious" },
    ],
  },
  {
    id: "cookies",
    icon: "🍪",
    label: "Cookies & Biscuits",
    items: [
      { name: "Assorted Cookies", desc: "Freshly baked daily, crisp and comforting" },
      { name: "Choco Chip Cookies", desc: "Classic with generous chocolate chunks", tag: "Bestseller" },
      { name: "Butter Biscuits", desc: "Melt-in-mouth, made with love" },
      { name: "Almond Cookies", desc: "Nutty and fragrant, perfect with chai" },
    ],
  },
  {
    id: "cafe",
    icon: "🥪",
    label: "Café Bites",
    items: [
      { name: "Dosa Wraps", desc: "Crispy dosa wrapped around savory fillings", tag: "Vegetarian" },
      { name: "Veg Chilli Cheese Momos", desc: "Perfectly balanced heat with gooey cheese center", tag: "Must Try" },
      { name: "Chicken Tikka Sandwich", desc: "Tandoori chicken with chutneys in toasted bread", tag: "Must Try" },
      { name: "Baked Mac & Cheese Pasta", desc: "Creamy, cheesy, oven-baked comfort" },
      { name: "Nachos", desc: "Crispy nachos with salsa, sour cream & jalapeños" },
    ],
  },
  {
    id: "drinks",
    icon: "🍫",
    label: "Drinks",
    items: [
      { name: "Belgium Hot Chocolate", desc: "Deep, authentic, one of the best in Vizag", tag: "Must Try" },
      { name: "Chocolate Milkshake", desc: "Thick, creamy, rich chocolate bliss" },
      { name: "Creamy Shakes", desc: "Various flavors — butterscotch, vanilla, strawberry" },
    ],
  },
];

interface MenuProps {
  cartItems: { name: string; qty: number }[];
  onAdd: (name: string, category: string) => void;
}

function AddButton({ itemName, category, qty, onAdd }: { itemName: string; category: string; qty: number; onAdd: (name: string, category: string) => void }) {
  const [flash, setFlash] = useState(false);

  const handleClick = () => {
    onAdd(itemName, category);
    setFlash(true);
    setTimeout(() => setFlash(false), 700);
  };

  return (
    <button
      onClick={handleClick}
      data-testid={`add-to-order-${itemName.toLowerCase().replace(/\s+/g, "-")}`}
      className={`mt-4 w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
        flash
          ? "bg-[#5C3317] text-[#FDF3E7]"
          : qty > 0
          ? "bg-[#D4956A]/20 text-[#D4956A] border border-[#D4956A]/40 hover:bg-[#D4956A]/30"
          : "bg-[#E8C5A0]/60 text-[#5C3317] border border-[#E8C5A0] hover:bg-[#D4956A]/20 hover:border-[#D4956A]/40 hover:text-[#D4956A]"
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {flash ? (
          <motion.span key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="flex items-center gap-1.5">
            <Check className="w-4 h-4" /> Added!
          </motion.span>
        ) : qty > 0 ? (
          <motion.span key="count" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-1.5">
            <Plus className="w-4 h-4" /> Add more · {qty} in cart
          </motion.span>
        ) : (
          <motion.span key="add" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-1.5">
            <Plus className="w-4 h-4" /> Add to Order
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

export default function Menu({ cartItems, onAdd }: MenuProps) {
  const [active, setActive] = useState("cakes");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const current = categories.find((c) => c.id === active)!;
  const getQty = (name: string) => cartItems.find((i) => i.name === name)?.qty ?? 0;

  return (
    <section id="menu" className="py-20 px-4" style={{ background: "linear-gradient(180deg, #FDF3E7 0%, #F5E6D0 100%)" }}>
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#B56576] mb-3">Our Offerings</span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#5C3317] mb-2">The Menu</h2>
          <p className="text-[#5C3317]/60 mt-3">Price range: ₹200–₹400 per person · Tap any item to add it to your WhatsApp order</p>
          <div className="w-16 h-0.5 bg-[#D4956A] mx-auto mt-4" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              data-testid={`menu-tab-${cat.id}`}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                active === cat.id
                  ? "bg-[#5C3317] text-[#FDF3E7] shadow-md"
                  : "bg-white/70 text-[#5C3317] border border-[#E8C5A0] hover:border-[#D4956A]"
              }`}
            >
              <span>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </motion.div>

        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {current.items.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              data-testid={`menu-item-${item.name.toLowerCase().replace(/\s+/g, "-")}`}
              className="bg-white/70 border border-[#E8C5A0] rounded-2xl p-5 hover:shadow-md transition-all duration-300 flex flex-col"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-serif text-[#5C3317] font-semibold">{item.name}</h3>
                {item.tag && (
                  <span className={`shrink-0 text-xs px-2 py-0.5 rounded-full font-medium ${
                    item.tag === "Bestseller" ? "bg-[#D4956A]/20 text-[#D4956A]" :
                    item.tag === "Must Try" ? "bg-[#B56576]/15 text-[#B56576]" :
                    item.tag === "Eggless Available" ? "bg-green-100 text-green-700" :
                    "bg-[#E8C5A0] text-[#5C3317]"
                  }`}>
                    {item.tag}
                  </span>
                )}
              </div>
              <p className="text-sm text-[#5C3317]/60 flex-1">{item.desc}</p>
              <AddButton
                itemName={item.name}
                category={current.label}
                qty={getQty(item.name)}
                onAdd={onAdd}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
