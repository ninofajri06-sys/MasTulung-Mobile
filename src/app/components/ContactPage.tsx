import { motion } from "motion/react";
import { Mail, Phone, MapPin } from "lucide-react";

export function ContactPage() {
  const items = [
    { Icon: Phone, label: "Telepon", value: "+62 813-5830-7627" },
    { Icon: Mail, label: "Email", value: "halo@mastulung.id" },
    { Icon: MapPin, label: "Lokasi", value: "Yogyakarta, Indonesia" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="absolute inset-0 pt-[103px] px-[18px]"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        className="bg-[#ebf3fc] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] h-[134px] flex items-center px-[18px]"
      >
        <p className="font-bold text-[40px] text-black">Contact Us</p>
      </motion.div>

      <div className="mt-8 space-y-3">
        {items.map(({ Icon, label, value }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.08, duration: 0.35 }}
            className="bg-white/80 backdrop-blur border border-[#4a90e2]/30 rounded-[12px] p-4 flex gap-3 items-center shadow-sm"
          >
            <div className="size-10 rounded-full bg-[#4a90e2]/15 text-[#4a90e2] flex items-center justify-center">
              <Icon size={20} />
            </div>
            <div>
              <p className="text-[12px] text-[#737373]">{label}</p>
              <p className="text-[14px] font-semibold text-black">{value}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
