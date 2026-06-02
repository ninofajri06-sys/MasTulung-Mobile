import { Star } from "lucide-react";

interface ServiceCardProps {
  title: string;
  desc: string;
  onOrder: () => void;
}

export function ServiceCard({ title, desc, onOrder }: ServiceCardProps) {
  return (
    <div className="bg-[#ebf3fc]/85 rounded-[20px] w-[280px] flex-shrink-0 overflow-hidden shadow-sm">
      <div className="flex flex-col gap-[10px] px-[25px] pt-[25px] pb-[25px]">
        <div className="flex items-center justify-between w-full">
          <p className="font-bold text-[14px] tracking-[0.2px]">
            <span className="text-black">Layanan</span>
            <span className="text-[#4a90e2]"> MasTulung</span>
          </p>
          <div className="bg-[#252b42] flex gap-[5px] items-center px-[5px] py-[5px] rounded-[20px]">
            <Star size={14} fill="#FFCE31" stroke="#FFCE31" />
            <span className="text-white text-[12px]">4.9</span>
          </div>
        </div>
        <p className="font-bold text-[#252b42] text-[16px] leading-[24px]">{title}</p>
        <p className="text-[#737373] text-[14px] leading-[20px]">{desc}</p>
        <button
          onClick={onOrder}
          className="border border-[#23a6f0] rounded-[37px] px-[20px] py-[10px] self-start hover:bg-[#23a6f0] hover:text-white transition-colors active:scale-95"
        >
          <span className="font-bold text-[#23a6f0] text-[14px] hover:text-white">
            Pesan Sekarang
          </span>
        </button>
      </div>
    </div>
  );
}
