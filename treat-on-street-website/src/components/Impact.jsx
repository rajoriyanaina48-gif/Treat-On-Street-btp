import { Activity, ArrowRight } from 'lucide-react'
import vetTeamPhoto from '../assets/impact-vet-team.webp'
import { btnGhost, em, heading, kickerLight } from '../ui'

export default function Impact() {
    return <section id="impact" className="grid bg-[#262c3d] lg:grid-cols-2">
        <div className="relative min-h-[350px] lg:min-h-[610px]">
            <img src={vetTeamPhoto} alt="Veterinary team treating a rescued street dog" className="absolute inset-0 size-full object-cover object-[50%_40%]" />
            <div className="absolute bottom-6 left-6 rounded-lg bg-[#394054] px-4 py-3 font-[Manrope] text-[11px] font-bold text-white md:bottom-7 md:left-8">
                Real rescues, photographed by our team.
            </div>
        </div>

        <div className="px-6 py-14 md:py-16 lg:px-[11%] lg:pb-16 lg:pt-[86px]">
            <div className={kickerLight}>04 / OUR IMPACT</div>
            <div className="mt-9 font-[Manrope] text-[clamp(75px,10vw,135px)] font-extrabold leading-none tracking-[-.09em] text-[#353c4f] lg:mt-11">
                13,000<span className="text-[#8296cc]">+</span>
            </div>
            <h2 className={`${heading} mt-4 mb-5 text-[35px] md:text-[clamp(35px,4vw,53px)]`}>
                Rescues. <em className={em}>Real lives.</em><br />A reason to keep going.
            </h2>
            <p className="mb-8 max-w-[440px] text-[13px] leading-[1.9] text-[#aab3c9]">
                Every number represents an animal who mattered — a life that deserved help, care and a chance. This journey is powered by compassion and people who choose to make a difference.
            </p>
            <a className={btnGhost} href="#donate">Be part of the next rescue <ArrowRight size={17} /></a>

            <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-5 text-[9px] tracking-[.08em] text-[#5b6784] lg:mt-14 lg:flex-row lg:justify-between">
                <span className="flex items-center gap-2"><Activity size={17} /> 13,000+ rescues shared by the trust</span>
                <span>BHARATPUR, RAJASTHAN</span>
            </div>
        </div>
    </section>
}
