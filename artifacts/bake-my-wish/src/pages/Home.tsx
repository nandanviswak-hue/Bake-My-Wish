import { useState, useCallback } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import CustomOrder from "@/components/CustomOrder";
import Reviews from "@/components/Reviews";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import OrderCart, { CartItem } from "@/components/OrderCart";

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const handleAdd = useCallback((name: string, category: string) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.name === name);
      if (existing) {
        return prev.map((i) => i.name === name ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { name, category, qty: 1 }];
    });
  }, []);

  const handleRemove = useCallback((name: string) => {
    setCartItems((prev) => {
      const item = prev.find((i) => i.name === name);
      if (!item) return prev;
      if (item.qty <= 1) return prev.filter((i) => i.name !== name);
      return prev.map((i) => i.name === name ? { ...i, qty: i.qty - 1 } : i);
    });
  }, []);

  const handleDelete = useCallback((name: string) => {
    setCartItems((prev) => prev.filter((i) => i.name !== name));
  }, []);

  const handleClear = useCallback(() => setCartItems([]), []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Menu
          cartItems={cartItems}
          onAdd={handleAdd}
        />
        <CustomOrder />
        <Reviews />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <OrderCart
        items={cartItems}
        onAdd={handleAdd}
        onRemove={handleRemove}
        onDelete={handleDelete}
        onClear={handleClear}
      />
    </div>
  );
}
