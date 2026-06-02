import imgImage from "./77d27a3b43e7b6fe5cbace67979037a153c07eae.png";

function Image() {
  return (
    <div className="h-[603px] opacity-85 relative shrink-0 w-full" data-name="Image">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
    </div>
  );
}

export default function Container() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" data-name="Container">
      <Image />
    </div>
  );
}