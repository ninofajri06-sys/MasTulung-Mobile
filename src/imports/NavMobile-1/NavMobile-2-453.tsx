import svgPaths from "./svg-fyfbatdz9v";

function ChevronDown() {
  return (
    <div className="absolute left-[42px] size-[10px] top-[-128px]" data-name="ChevronDown">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="ChevronDown">
          <path d={svgPaths.p21ff1c70} fill="var(--fill-0, #1D252C)" id="Vector" stroke="var(--stroke-0, #1D252C)" strokeWidth="0.25" />
        </g>
      </svg>
    </div>
  );
}

function NavItem() {
  return (
    <div className="absolute contents left-[42px] top-[-134px]" data-name="nav-item">
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Roboto:Regular',sans-serif] font-normal h-[25px] justify-center leading-[0] left-[63px] text-[#272727] text-[24px] top-[-34.5px] w-[206px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal]">Contact Us</p>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Roboto:Regular',sans-serif] font-normal h-[25px] justify-center leading-[0] left-[63px] text-[#272727] text-[24px] top-[-76.5px] w-[204px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal]">About</p>
      </div>
      <ChevronDown />
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Roboto:Regular',sans-serif] font-normal h-[25px] justify-center leading-[0] left-[63px] text-[#272727] text-[24px] top-[-121.5px] w-[135px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal]">Discovery</p>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[-10px] p-[10px] top-[-10px] w-[394px]">
      <div className="bg-white h-[75px] relative shrink-0 w-full" data-name="bg" />
    </div>
  );
}

function HamburgerMenu() {
  return (
    <div className="absolute contents left-[30px] top-[29px]" data-name="hamburger-menu">
      <div className="absolute bg-[#272727] h-[3px] left-[30px] top-[29px] w-[32px]" />
      <div className="absolute bg-[#272727] h-[3px] left-[30px] top-[36px] w-[32px]" />
      <div className="absolute bg-[#272727] h-[3px] left-[30px] top-[43px] w-[32px]" />
    </div>
  );
}

function Logo() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="logo">
      <div className="h-[22.656px] relative shrink-0 w-[135.754px]" data-name="wordmark">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 135.754 22.656">
          <path d={svgPaths.p15dd8700} fill="var(--fill-0, #4A90E2)" id="wordmark" />
        </svg>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[114px] p-[10px] top-[17px] w-[146px]">
      <Logo />
    </div>
  );
}

function IcnSearchIcnXs() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[20px] left-[calc(50%+133.5px)] top-1/2 w-[20.001px]" data-name="icn search .icn-xs">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.0009 19.9996">
        <g id="icn search .icn-xs">
          <path clipRule="evenodd" d={svgPaths.p2ff85800} fill="var(--fill-0, #737373)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

export default function NavMobile() {
  return (
    <div className="bg-white relative size-full" data-name="nav/mobile">
      <div className="absolute h-[78px] left-0 top-0 w-[374px]" data-name="bg-window" />
      <div className="absolute h-0 left-0 top-[76px] w-[375px]" data-name="separator">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 375 1">
            <line id="separator" stroke="var(--stroke-0, #E5E5E5)" x2="375" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <NavItem />
      <Frame1 />
      <HamburgerMenu />
      <Frame />
      <IcnSearchIcnXs />
    </div>
  );
}