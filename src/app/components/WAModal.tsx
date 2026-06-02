import { useState } from "react";
import { motion } from "motion/react";

interface WAModalProps {
  onClose: () => void;
  onShowQR: () => void;
  phone?: string;
}

export function WAModal({ onClose, onShowQR, phone = "+6281358307627" }: WAModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.85, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 22, stiffness: 280 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white border border-[#4a90e2] rounded-[16px] w-[320px] p-5 relative"
      >
        <p className="font-semibold text-[16px] text-black">
          Hubungi Penyedia Jasa
        </p>
        <p className="text-[12px] text-black mt-1">
          Silahkan salin nomor dibawah ini atau tekan buka WhatsApp
        </p>

        <div className="mt-4 bg-[#f8f9fa] border border-[#b3b3b3] rounded-[10px] flex items-center justify-between px-3 py-3">
          <span className="text-[14px]">{phone}</span>
          <button
            onClick={handleCopy}
            className="bg-[#50e3c2] text-white font-semibold text-[14px] px-4 py-2 rounded-[5px] hover:bg-[#3dccae] transition-colors active:scale-95"
          >
            {copied ? "✓" : "Salin"}
          </button>
        </div>

        <a
          href={`https://wa.me/${phone.replace(/[^0-9]/g, "")}`}
          target="_blank"
          rel="noreferrer"
          className="mt-4 block bg-[#4a90e2] text-white text-center font-semibold text-[14px] py-3 rounded-[5px] hover:bg-[#3b7cc4] transition-colors active:scale-95"
        >
          Buka WhatsApp
        </a>

        <div className="mt-2 flex justify-between items-center">
          <button
            onClick={onClose}
            className="text-[#888] text-[12px] py-2 px-2 hover:underline"
          >
            Tutup
          </button>
          <button
            onClick={onShowQR}
            className="text-[#23a6f0] text-[12px] py-2 px-2 hover:underline"
          >
            Atau scan QR
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
