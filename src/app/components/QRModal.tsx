import { motion } from "motion/react";
import { QRCodeSVG } from "qrcode.react";

const WA_URL = "https://wa.me/6281358307627?text=Mas%20Tulung";

interface QRModalProps {
  onClose: () => void;
  onBack: () => void;
}

export function QRModal({ onClose, onBack }: QRModalProps) {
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
        className="bg-white border border-[#4a90e2] rounded-[16px] w-[320px] p-6 relative"
      >
        <p className="font-semibold text-[16px] text-center text-black">
          Hubungi Penyedia Jasa
        </p>
        <p className="text-[12px] text-center text-black mt-2">
          Silahkan scan kode QR dibawah
        </p>
        <div className="mt-4 flex justify-center">
          <div className="bg-white p-3 rounded-[10px] border border-[#b3b3b3]">
            <QRCodeSVG
              value={WA_URL}
              size={180}
              bgColor="#ffffff"
              fgColor="#000000"
              level="M"
            />
          </div>
        </div>
        <div className="mt-5 flex justify-center gap-2">
          <button
            onClick={onBack}
            className="text-[#23a6f0] px-4 py-2 text-[12px] hover:underline"
          >
            Kembali
          </button>
          <button
            onClick={onClose}
            className="bg-[#4a90e2] text-white px-5 py-2 rounded-[5px] font-semibold text-[14px] hover:bg-[#3b7cc4] transition-colors active:scale-95"
          >
            Tutup
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
