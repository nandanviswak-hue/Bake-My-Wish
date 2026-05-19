import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  occasion: z.string().min(1, "Please select an occasion"),
  flavour: z.string().min(2, "Please enter a flavour preference"),
  date: z.string().min(1, "Please select a date"),
  phone: z.string().min(10, "Valid phone number required").max(15),
});

type FormData = z.infer<typeof schema>;

const occasions = ["Birthday", "Wedding", "Anniversary", "Baby Shower", "Graduation", "Corporate Event", "Festival", "Other"];

const specialties = [
  { icon: "🎂", title: "Bento Cakes", desc: "Adorable mini cakes with personalized art" },
  { icon: "🎨", title: "Themed Birthday Cakes", desc: "From unicorns to superheroes" },
  { icon: "💍", title: "Wedding Cakes", desc: "Elegant multi-tier masterpieces" },
  { icon: "🌸", title: "Eggless Cakes", desc: "All flavours, zero compromise" },
];

export default function CustomOrder() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", occasion: "", flavour: "", date: "", phone: "" },
  });

  const onSubmit = (data: FormData) => {
    const msg = `Hi! I'd like to order a custom cake.%0AName: ${data.name}%0AOccasion: ${data.occasion}%0AFlavour: ${data.flavour}%0ADate Needed: ${data.date}%0APhone: ${data.phone}`;
    window.open(`https://wa.me/919581738528?text=${msg}`, "_blank");
  };

  return (
    <section id="custom-order" className="py-20 px-4 bg-[#5C3317]">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#D4956A] mb-3">Made Just for You</span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#FDF3E7] mb-4">Your Dream Cake Awaits</h2>
          <p className="text-[#E8C5A0]/70 max-w-xl mx-auto">
            Every cake we bake is a one-of-a-kind creation. Tell us your vision — we'll bring it to life.
          </p>
          <div className="w-16 h-0.5 bg-[#D4956A] mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {specialties.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="bg-white/10 border border-white/10 rounded-2xl p-4 text-center"
            >
              <div className="text-3xl mb-2">{s.icon}</div>
              <div className="font-semibold text-[#FDF3E7] text-sm mb-1">{s.title}</div>
              <div className="text-[#E8C5A0]/60 text-xs">{s.desc}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="bg-[#FDF3E7] rounded-3xl p-8 md:p-10 max-w-2xl mx-auto"
        >
          <h3 className="font-serif text-2xl text-[#5C3317] mb-6 text-center">Request Your Custom Cake</h3>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[#5C3317]">Your Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter your name"
                          data-testid="input-name"
                          className="border-[#E8C5A0] focus:border-[#D4956A]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="occasion"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[#5C3317]">Occasion</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-occasion" className="border-[#E8C5A0]">
                            <SelectValue placeholder="Select occasion" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {occasions.map((o) => (
                            <SelectItem key={o} value={o}>{o}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="flavour"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[#5C3317]">Flavour Preference</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., Chocolate truffle, Red velvet, Butterscotch..."
                        data-testid="input-flavour"
                        className="border-[#E8C5A0] focus:border-[#D4956A]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid sm:grid-cols-2 gap-5">
                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[#5C3317]">Date Needed</FormLabel>
                      <FormControl>
                        <Input
                          type="date"
                          data-testid="input-date"
                          className="border-[#E8C5A0] focus:border-[#D4956A]"
                          min={new Date().toISOString().split("T")[0]}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[#5C3317]">Phone Number</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="+91 99999 99999"
                          data-testid="input-phone"
                          className="border-[#E8C5A0] focus:border-[#D4956A]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <button
                type="submit"
                data-testid="button-submit-order"
                className="w-full bg-[#25D366] hover:bg-[#20b858] text-white font-semibold py-4 rounded-xl transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-2 text-lg"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
                </svg>
                Send on WhatsApp
              </button>
            </form>
          </Form>
        </motion.div>
      </div>
    </section>
  );
}
