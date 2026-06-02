import { motion } from "motion/react";
import { ServiceCard } from "./ServiceCard";
import { TestimonialCard } from "./TestimonialCard";

const services = [
  { title: "Pindah Kos", desc: "Tossa/Mobil" },
  { title: "Antar Makanan", desc: "Layanan antar makanan" },
  { title: "Antar Barang", desc: "Layanan antar barang" },
  { title: "Titip Laundry", desc: "Min 5kg" },
  { title: "Titip Belanja", desc: "Layanan titip belanja" },
  { title: "Lainnya", desc: "Jasa Intel dan lain lain" },
];

const testimonials = [
  { quote: "Cepat & Ramah", title: "Andi", desc: "Mahasiswa" },
  { quote: "Sangat Membantu", title: "Sari", desc: "Karyawan" },
  { quote: "Recommended", title: "Budi", desc: "Freelancer" },
  { quote: "Top Service", title: "Rina", desc: "Ibu Rumah Tangga" },
];

interface HomePageProps {
  onOrder: () => void;
}

export function HomePage({ onOrder }: HomePageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="absolute inset-0 pt-[76px]"
    >
      <div className="px-[18px] pt-[27px]">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="bg-[#C2D9F5]/85 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] rounded-[2px] px-5 pt-5 pb-6"
        >
          <p className="font-bold text-[21px] text-black">
            Butuh Bantuan?{" "}
            <span className="text-[#4a90e2]">MasTulung</span> Siap!
          </p>
          <p className="font-semibold text-[18px] text-black text-left mt-4">
            Antar Jemput? Pindahan Kos? Titip Barang? Beliin ini itu?
          </p>
        </motion.div>

        <div className="mt-8">
          <h2 className="font-bold text-[20px] text-black mb-4">Layanan Kami</h2>
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 snap-x no-scrollbar px-[18px]">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.05, duration: 0.35 }}
            className="snap-start"
          >
            <ServiceCard title={s.title} desc={s.desc} onOrder={onOrder} />
          </motion.div>
        ))}
      </div>

      <div className="px-[18px] mt-6">
        <h2 className="font-bold text-[20px] text-black mb-4">Testimoni</h2>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 snap-x no-scrollbar px-[18px] mb-10">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.title}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.05, duration: 0.35 }}
            className="snap-start"
          >
            <TestimonialCard {...t} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
