import imgGlobe from "../../imports/Container/77d27a3b43e7b6fe5cbace67979037a153c07eae.png";

export function Background() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-white" />
      <div className="absolute inset-x-0 bottom-0 h-[72%]">
        <img
          src={imgGlobe}
          alt=""
          className="w-full h-full object-cover object-top opacity-85"
        />
      </div>
    </div>
  );
}
