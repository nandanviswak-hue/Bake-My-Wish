import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Trash2, Plus, Minus, Send } from "lucide-react";

export interface CartItem {
  name: string;
  category: string;
  qty: number;
}

interface OrderCartProps {
  items: CartItem[];
  onAdd: (name: string) => void;
  onRemove: (name: string) => void;
  onDelete: (name: string) => void;
  onClear: () => void;
}

export default function OrderCart({ items, onAdd, onRemove, onDelete, onClear }: OrderCartProps) {
  const [open, setOpen] = useState(false);
  const total = items.reduce((s, i) => s + i.qty, 0);

  const sendOrder = () => {
    const lines = items.map((i) => `• ${i.name} x${i.qty}`).join("%0A");
    const msg = `Hi Bake My Wish! I'd like to order:%0A%0A${lines}%0A%0APlease let me know the price and availability.`;
    window.open(`https://wa.me/919581738528?text=${msg}`, "_blank");
  };

  return (
    <>
      <AnimatePresence>
        {total > 0 && (
          <motion.button
            key="cart-btn"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setOpen(true)}
            data-testid="cart-open-button"
            className="fixed bottom-24 right-6 z-50 bg-[#5C3317] text-[#FDF3E7] w-14 h-14 rounded-full flex items-center justify-center shadow-xl hover:bg-[#D4956A] transition-colors"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
          >
            <ShoppingBag className="w-6 h-6" />
            <motion.span
              key={total}
              initial={{ scale: 1.4 }}
              animate={{ scale: 1 }}
              className="absolute -top-1.5 -right-1.5 bg-[#B56576] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center"
            >
              {total}
            </motion.span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 60, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-[#FDF3E7] rounded-t-3xl shadow-2xl max-h-[85vh] flex flex-col md:right-6 md:left-auto md:bottom-6 md:w-96 md:rounded-3xl"
              data-testid="cart-panel"
            >
              <div className="flex items-center justify-between px-6 py-5 border-b border-[#E8C5A0]">
                <div>
                  <h3 className="font-serif text-xl text-[#5C3317] font-bold">Your Order</h3>
                  <p className="text-xs text-[#5C3317]/50 mt-0.5">{total} item{total !== 1 ? "s" : ""} selected</p>
                </div>
                <div className="flex items-center gap-2">
                  {items.length > 0 && (
                    <button
                      onClick={onClear}
                      data-testid="cart-clear"
                      className="text-xs text-[#B56576] hover:text-[#5C3317] transition-colors flex items-center gap-1 font-medium"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Clear all
                    </button>
                  )}
                  <button
                    onClick={() => setOpen(false)}
                    data-testid="cart-close"
                    className="w-8 h-8 rounded-full bg-[#E8C5A0]/60 flex items-center justify-center hover:bg-[#E8C5A0] transition-colors ml-2"
                  >
                    <X className="w-4 h-4 text-[#5C3317]" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20, height: 0, marginBottom: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center gap-3 bg-white/70 border border-[#E8C5A0] rounded-xl px-4 py-3"
                      data-testid={`cart-item-${item.name.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-[#5C3317] text-sm truncate">{item.name}</p>
                        <p className="text-xs text-[#5C3317]/50">{item.category}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => onRemove(item.name)}
                          data-testid={`cart-minus-${item.name}`}
                          className="w-7 h-7 rounded-full border border-[#E8C5A0] flex items-center justify-center hover:bg-[#E8C5A0] transition-colors"
                        >
                          <Minus className="w-3 h-3 text-[#5C3317]" />
                        </button>
                        <span className="w-5 text-center font-bold text-[#5C3317] text-sm">{item.qty}</span>
                        <button
                          onClick={() => onAdd(item.name)}
                          data-testid={`cart-plus-${item.name}`}
                          className="w-7 h-7 rounded-full bg-[#5C3317] flex items-center justify-center hover:bg-[#D4956A] transition-colors"
                        >
                          <Plus className="w-3 h-3 text-white" />
                        </button>
                        <button
                          onClick={() => onDelete(item.name)}
                          data-testid={`cart-delete-${item.name}`}
                          className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[#B56576]/10 transition-colors ml-1"
                        >
                          <X className="w-3.5 h-3.5 text-[#B56576]" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-[#E8C5A0]">
                <div className="bg-[#E8C5A0]/30 rounded-xl p-3 mb-4 text-xs text-[#5C3317]/70 text-center">
                  Prices shared on WhatsApp · ₹200–₹400 per person
                </div>
                <button
                  onClick={sendOrder}
                  data-testid="cart-send-whatsapp"
                  className="w-full bg-[#25D366] hover:bg-[#20b858] text-white font-bold py-4 rounded-2xl transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-2 text-base"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
                  </svg>
                  Send Order on WhatsApp
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
