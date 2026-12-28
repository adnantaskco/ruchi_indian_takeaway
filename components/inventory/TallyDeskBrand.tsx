"use client";

export function TallyDeskHeaderLogo({ className = "" }: { className?: string }) {
  return (
    <a
      href="#home"
      className={`inline-flex items-center gap-[9px] shrink-0 select-none ${className}`}
      aria-label="TallyDesk Inventory Home"
    >
      <div className="relative h-[46px] w-[46px] overflow-hidden rounded-[13px] shrink-0 shadow-[3px_4px_4px_rgba(255,0,34,0.14)]">
        <div className="absolute inset-0 rounded-[13px] bg-gradient-to-b from-[#ff7e4d] to-[#fe4d0a] to-[67%]" />
        <img
          src="/images/inventory/41e2b11cf10ef1ff.svg"
          alt=""
          width={30}
          height={35}
          className="absolute inset-[15.32%_15.38%_9.79%_21.75%] w-[62.87%] h-[74.89%] max-w-none"
        />
        <div className="pointer-events-none absolute -left-0.5 top-[31px] h-[19px] w-[50px] -rotate-15 bg-white" />
        <div
          className="pointer-events-none absolute left-[0.5px] top-[33px] h-[17px] w-[50px] -rotate-[14.98deg] shadow-[0_-3px_2px_-2px_rgba(223,62,70,0.3)]"
          style={{
            backgroundImage:
              "linear-gradient(190.41deg, rgb(255, 70, 0) -17.65%, rgb(208, 57, 0) 41.73%)",
          }}
        />
      </div>
      <div className="flex flex-col items-end leading-none">
        <img
          src="/images/inventory/82c270b956bc2d44.svg"
          alt="TallyDesk"
          width={112}
          height={21}
          className="h-[20.6px] w-[111.7px] max-w-none"
        />
        <span className="[font-family:var(--font-work-sans),sans-serif] text-[15.5px] sm:text-[17px] font-medium tracking-[0.09em] uppercase text-[#210001] mt-0.5">
          Inventory
        </span>
      </div>
    </a>
  );
}

export function TallyDeskFooterLogo() {
  return (
    <div className="inline-flex items-center gap-[15px]">
      <img
        src="/images/inventory/956d855d51e6f5b6.svg"
        alt=""
        width={55}
        height={40}
        className="h-[40px] w-[55px] shrink-0 max-w-none"
      />
      <span className="[font-family:var(--font-righteous),sans-serif] text-[34px] sm:text-[38.75px] leading-none text-white whitespace-nowrap">
        Tally<span className="text-[#fe4d0a]">Desk</span>
      </span>
    </div>
  );
}
