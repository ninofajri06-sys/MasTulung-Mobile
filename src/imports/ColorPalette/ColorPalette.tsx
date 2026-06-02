import svgPaths from "./svg-ga8xd83b8p";

export default function ColorPalette() {
  return (
    <div className="bg-white relative size-full" data-name="Color Palette">
      <div className="absolute h-[2154.5px] left-[237.5px] top-[194.5px] w-[3323.5px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3323.5 2154.5">
          <g id="Rectangle 1">
            <path d="M0 0H338V344H0V0Z" fill="#4A90E2" />
            <path d="M0 413H338V757H0V413Z" fill="#EBF3FC" />
            <path d="M421 413H759V757H421V413Z" fill="#2E72C4" />
            <path d="M0 1030H338V1374H0V1030Z" fill="#50E3C2" />
            <path d={svgPaths.p3d77700} fill="#B3B3B3" />
            <path d={svgPaths.p183aad80} fill="white" />
            <path d={svgPaths.p3fdf9200} fill="black" />
            <path d={svgPaths.p9617b80} fill="#50E3C2" />
            <path d={svgPaths.p1658ac80} fill="#F5A623" />
            <path d={svgPaths.p3456a900} fill="#E74C3C" />
            <path d={svgPaths.p3d2c9100} fill="var(--fill-0, #F8F9FA)" />
            <path d="M421 0H759V344H421V0Z" fill="#EBF3FC" />
            <path d={svgPaths.p33745b00} fill="#4A90E2" />
            <path d={svgPaths.p3d395900} fill="#92BFEC" />
            <path d="M842 0H1180V344H842V0Z" fill="#C2D9F5" />
            <path d="M2116 0H2454V344H2116V0Z" fill="#2E72C4" />
            <path d="M2558 0H2896V172V344H2558V0Z" fill="#1A52A0" />
            <path d={svgPaths.p37e00280} fill="#0D347A" />
            <path d={svgPaths.p2d21b400} stroke="var(--stroke-0, black)" />
          </g>
        </svg>
      </div>
      <div className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal h-[73px] leading-[0] left-[1536px] not-italic text-[96px] text-black top-[1077px] w-[534px]">
        <p className="leading-[normal] mb-0">Neutral</p>
        <p className="leading-[normal]">​</p>
      </div>
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[237px] not-italic text-[96px] text-black top-[1846px] w-[534px]">Semantic</p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[2350px] not-italic text-[96px] text-black top-[1823px] w-[775px]">Background</p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal h-[73px] leading-[normal] left-[227px] not-italic text-[96px] text-black top-[1077px] w-[534px]">Secondary</p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal h-[73px] leading-[normal] left-[227.5px] not-italic text-[96px] text-black top-[65px] w-[534px]">Primary</p>
      <div className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal h-[1773px] leading-[0] left-[259px] not-italic text-[70px] text-black top-[2575px] w-[3190px] whitespace-pre-wrap">
        <p className="leading-[normal] mb-0">Keterangan:</p>
        <p className="leading-[normal] mb-0">​</p>
        <p className="leading-[normal] mb-0">{`Primary/Blue-Light         : Background ringan tombol, chip, highlight section`}</p>
        <p className="leading-[normal] mb-0">{`Primary/Blue                   : Tombol utama, link aktif, navbar highlight, ikon aktif`}</p>
        <p className="leading-[normal] mb-0">{`Primary/Blue-Dark         : Hover state tombol, teks link saat `}</p>
        <p className="leading-[normal] mb-0">​</p>
        <p className="leading-[normal] mb-0">{`Secondary/Teal              : Aksen dekoratif, highlight fitur unggulan, garis pembatas aktif`}</p>
        <p className="leading-[normal] mb-0">​</p>
        <p className="leading-[normal] mb-0">{`Neutral/White                 : Background kartu, modal, navbar, form input`}</p>
        <p className="leading-[normal] mb-0">{`Neutral/Gray                   : Border, placeholder teks, ikon nonaktif, tombol disabled`}</p>
        <p className="leading-[normal] mb-0">{`Neutral/Black                  : Teks heading, teks utama, ikon `}</p>
        <p className="leading-[normal] mb-0">​</p>
        <p className="leading-[normal] mb-0">{`Semantic/Success          : Badge "Terkirim", badge "Selesai", notifikasi berhasil`}</p>
        <p className="leading-[normal] mb-0">{`Semantic/Warning          : Badge "Diproses", badge "Menunggu", peringatan ringan`}</p>
        <p className="leading-[normal] mb-0">{`Semantic/Danger            : Badge "Gagal", pesan error form, aksi hapus/`}</p>
        <p className="leading-[normal] mb-0">​</p>
        <p className="leading-[normal]">{`Background/Surface       : Background halaman, background section abu terang, pemisah area konten`}</p>
      </div>
    </div>
  );
}