// A handwritten paper tag, slightly off-square on purpose.
export default function ChefsPick({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-block -rotate-3 rounded-[2px] bg-[#f6efdc] px-2.5 pt-0.5 pb-1 font-hand text-[18px] sm:text-[22px] font-semibold leading-none text-[#5a3d17] shadow-[0_2px_6px_rgba(0,0,0,0.28)] ${className}`}
    >
      Chef&apos;s pick
    </span>
  );
}
