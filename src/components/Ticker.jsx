import { Fragment } from 'react'
import { PawPrint } from 'lucide-react'

const words = ['RESCUE', 'RECOVER', 'REHABILITATE', 'REHOME & CARE', 'REPEAT WITH LOVE']

export default function Ticker() {
    return <section className="flex h-[58px] items-center gap-6 overflow-hidden whitespace-nowrap bg-[#353c4f] px-6 font-[Manrope] text-[9px] font-extrabold tracking-[.15em] text-white/85 md:justify-evenly md:gap-0 md:text-[11px]">
        {words.map((w) => <Fragment key={w}><span>{w}</span><PawPrint className="size-4 shrink-0 text-[#8296cc]" /></Fragment>)}
    </section>
}
