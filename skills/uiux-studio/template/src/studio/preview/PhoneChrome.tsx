import { BatteryFull, Signal, Wifi } from 'lucide-react'

export function PhoneChrome() {
  return (
    <>
      <span
        aria-hidden
        dir="ltr"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between px-8 pt-3.5 text-[15px] leading-5 font-semibold"
      >
        <span>9:41</span>
        <span className="flex items-center gap-1.5">
          <Signal size={16} />
          <Wifi size={16} />
          <BatteryFull size={22} />
        </span>
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-2 z-20 mx-auto h-[5px] w-[134px] rounded-full bg-current"
      />
    </>
  )
}
