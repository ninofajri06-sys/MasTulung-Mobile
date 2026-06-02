import svgPaths from "./svg-v7hr2nz8ay";

function NavItem() {
  return (
    <div className="[word-break:break-word] absolute contents font-['Roboto:Regular',sans-serif] font-normal leading-[0] left-[63px] text-[#272727] text-[24px] top-[96px]" data-name="nav-item">
      <div className="-translate-y-1/2 absolute flex flex-col h-[25px] justify-center left-[63px] top-[195.5px] w-[206px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal]">Testimoni</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col h-[25px] justify-center left-[63px] top-[153.5px] w-[204px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal]">Layanan</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col h-[25px] justify-center left-[63px] top-[108.5px] w-[135px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal]">About Us</p>
      </div>
    </div>
  );
}

function IcnSearchIcnXs() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[20px] left-1/2 top-[calc(50%+23px)] w-[20.001px]" data-name="icn search .icn-xs">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.0009 19.9996">
        <g id="icn search .icn-xs">
          <path clipRule="evenodd" d={svgPaths.p2ff85800} fill="var(--fill-0, #737373)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Profile() {
  return (
    <div className="absolute left-[280px] overflow-clip size-[30px] top-[23px]" data-name="Profile">
      <IcnSearchIcnXs />
    </div>
  );
}

function Logo() {
  return <div className="absolute h-[34px] left-[124px] top-[21px] w-[126px]" data-name="logo" />;
}

function HamburgerMenu() {
  return (
    <div className="absolute contents left-[33px] top-[26px]" data-name="hamburger-menu">
      <div className="absolute flex h-[22.867px] items-center justify-center left-[33px] top-[26.43px] w-[26.442px]">
        <div className="-rotate-40 flex-none">
          <div className="bg-[#272727] h-[3px] relative w-[32px]" />
        </div>
      </div>
      <div className="absolute flex h-[22.867px] items-center justify-center left-[33.07px] top-[26px] w-[26.442px]">
        <div className="flex-none rotate-40">
          <div className="bg-[#272727] h-[3px] relative w-[32px]" />
        </div>
      </div>
    </div>
  );
}

function IcnSearchIcnXs1() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[20px] left-[calc(50%+136.5px)] top-[calc(50%-76px)] w-[20.001px]" data-name="icn search .icn-xs">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.0009 19.9996">
        <g id="icn search .icn-xs">
          <path clipRule="evenodd" d={svgPaths.p2ff85800} fill="var(--fill-0, #737373)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Logo1() {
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
    <div className="absolute content-stretch flex items-center justify-center left-[115px] p-[10px] top-[18px] w-[146px]">
      <Logo1 />
    </div>
  );
}

export default function NavMobile() {
  return (
    <div className="bg-white relative size-full" data-name="nav/mobile">
      <div className="absolute h-[230px] left-0 top-0 w-[374px]" data-name="bg-window" />
      <div className="absolute h-0 left-0 top-[230px] w-[375px]" data-name="separator">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 375 1">
            <line id="separator" stroke="var(--stroke-0, #E5E5E5)" x2="375" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <NavItem />
      <div className="absolute bg-white h-[75px] left-0 top-0 w-[374px]" data-name="bg" />
      <div className="absolute h-0 left-0 top-[76px] w-[375px]" data-name="separator">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 375 1">
            <line id="separator" stroke="var(--stroke-0, #E5E5E5)" x2="375" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Profile />
      <Logo />
      <HamburgerMenu />
      <IcnSearchIcnXs1 />
      <Frame />
    </div>
  );
}