import { Heart, PawPrint } from 'lucide-react'
import { whatsapp } from '../constants'
import { btnGhost, em, heading, kickerLight, padX } from '../ui'

export default function Adoption() {
    return <section className={`${padX} flex flex-col items-start justify-between gap-10 bg-[#262c3d] py-16 md:py-[85px] lg:flex-row lg:items-center`}>
        <div>
            <div className={kickerLight}>09 / CARE BEYOND RESCUE</div>
            <h2 className={`${heading} mt-6 mb-5 text-[38px] md:text-[clamp(38px,4.5vw,59px)]`}>
                Every animal deserves<br /><em className={em}>a safe tomorrow.</em>
            </h2>
            <p className="mb-6 max-w-[500px] text-[13px] leading-[1.9] text-[#aab3c9]">
                Interested in adopting or fostering? Contact the trust to ask about animals currently under care and their needs. Availability is confirmed by the team.
            </p>
            <a className={btnGhost} href={whatsapp('Hello, I would like to know about adoption or fostering opportunities.')} target="_blank" rel="noreferrer">
                Ask about adoption / fostering <Heart size={16} />
            </a>
        </div>

        <div className="flex size-[160px] shrink-0 rotate-[8deg] flex-col items-center justify-center self-center rounded-full border border-white/25 text-center text-[#aab3c9] md:size-[210px]">
            <PawPrint className="size-7 text-[#a8b8e6]" />
            <span className="mt-3 text-[9px] tracking-[.25em] md:text-[10px]">ADOPT</span>
            <b className="my-2 font-[Manrope] text-[23px] font-extrabold leading-[.95] text-white md:text-[29px]">DON'T<br />SHOP</b>
            <small className="text-[9px] text-[#5b6784]">Give love a home</small>
        </div>
    </section>
}
