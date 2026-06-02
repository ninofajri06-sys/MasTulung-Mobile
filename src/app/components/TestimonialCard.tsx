import { User } from "lucide-react";

interface TestimonialCardProps {
  quote: string;
  title: string;
  desc: string;
}

export function TestimonialCard({ quote, title, desc }: TestimonialCardProps) {
  return (
    <div className="bg-[#ebf3fc]/85 rounded-[20px] min-w-[240px] w-[240px] flex-shrink-0 p-[24px] flex flex-col gap-[24px]">
      <p className="font-semibold text-[#1e1e1e] text-[24px] leading-[1.2] tracking-[-0.48px]">
        &ldquo;{quote}&rdquo;
      </p>
      <div className="flex gap-[12px] items-center">
        <div className="size-[40px] rounded-full bg-[#d9d9d9] flex items-center justify-center overflow-hidden">
          <User size={24} color="#888" />
        </div>
        <div className="flex flex-col gap-[2px]">
          <p className="font-semibold text-[#757575] text-[16px] leading-[1.4]">{title}</p>
          <p className="text-[#b3b3b3] text-[16px] leading-[1.4]">{desc}</p>
        </div>
      </div>
    </div>
  );
}
