import { motion } from "motion/react";

export function AboutPage() {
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
        <p className="font-bold text-[40px] text-black">About Us</p>
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="mt-[42px] text-[16px] text-black"
      >
        Platform layanan jasa yang menghubungkan kamu langsung ke penyedia jasa terpercaya melalui WhatsApp.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="mt-6 space-y-3 text-[14px] text-black/80"
      >
        <p>MasTulung membantu kebutuhan harian kamu — dari pindahan kos, antar makanan, titip belanja, hingga laundry.</p>
        <p>Kami percaya komunikasi langsung lewat WhatsApp menjadikan layanan lebih cepat, transparan, dan personal.</p>
      </motion.div>
    </motion.div>
  );
}
