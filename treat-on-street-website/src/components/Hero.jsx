import { ArrowDownRight, ArrowRight, Heart, PawPrint } from 'lucide-react'
import heroPhoto from '../assets/hero-rescue-puppy.webp'
import { btnPrimary, em, heading, kicker, padX, textLink } from '../ui'

/* Faint paw-print texture behind the hero (Tailwind has no utility for an SVG tile). */
const pawTexture = {
    backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cg fill='%23ffffff'%3E%3Cellipse cx='64' cy='88' rx='11' ry='14'/%3E%3Cellipse cx='90' cy='72' rx='11' ry='14'/%3E%3Cellipse cx='118' cy='72' rx='11' ry='14'/%3E%3Cellipse cx='144' cy='88' rx='11' ry='14'/%3E%3Cpath d='M104 100c16 0 30 15 30 30 0 11-11 17-30 17s-30-6-30-17c0-15 14-30 30-30z'/%3E%3Cellipse cx='228' cy='234' rx='11' ry='14'/%3E%3Cellipse cx='254' cy='218' rx='11' ry='14'/%3E%3Cpath d='M240 246c14 0 26 13 26 26 0 10-9 15-26 15s-26-5-26-15c0-13 12-26 26-26z'/%3E%3C/g%3E%3C/svg%3E\")",
    backgroundSize: '300px 300px',
}

export default function Hero() {
    return <section id="home" className={`${padX} relative grid items-center gap-12 bg-[#2f3546] pb-16 pt-14 md:pb-20 lg:grid-cols-[1.05fr_.95fr] lg:gap-[5vw] lg:pb-[86px] lg:pt-16`}>
        <div className="pointer-events-none absolute inset-0 opacity-[.055]" style={pawTexture} aria-hidden="true" />

        <div className="relative z-2">
            <div className={kicker}>
                <span className="h-px w-6 bg-[#5a678c]" /> RESCUE. HEAL. PROTECT.
            </div>
            <h1 className={`${heading} mt-5 mb-5 text-[43px] md:text-[56px] lg:text-[clamp(44px,6.2vw,88px)]`}>
                Small acts of kindness.<br /><em className={em}>Lives changed forever.</em>
            </h1>
            <p className="max-w-[46ch] text-[13px] leading-[1.85] text-[#aab3c9] md:text-sm">
                We stand beside the voiceless — rescuing injured street animals, helping them heal, and giving them the safe care and love they deserve.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
                <a className={btnPrimary} href="#donate">Help an animal <Heart size={17} /></a>
                <a className={textLink} href="#about">Discover our mission <ArrowDownRight size={18} /></a>
            </div>
            <div className="mt-10 flex items-center gap-3.5 lg:mt-14">
                <div className="grid h-11 w-11 place-items-center rounded-[10px] bg-white/[.07] text-[#a8b8e6]"><PawPrint /></div>
                <div className="flex flex-col gap-1"><b className="font-[Manrope] text-base font-extrabold text-white">13,000+</b><span className="text-[10px] text-[#aab3c9]">animals rescued so far</span></div>
                <div className="mx-2 h-9 w-px bg-white/10" />
                <div className="flex flex-col gap-1"><b className="font-[Manrope] text-base font-extrabold text-white">One mission</b><span className="text-[10px] text-[#aab3c9]">compassion without limits</span></div>
            </div>
        </div>

        <div className="relative z-2 w-[88%] max-w-[340px] justify-self-center md:max-w-[420px] lg:w-full lg:max-w-[470px]">
            <img src={heroPhoto} alt="A volunteer holding a rescued street puppy" className="aspect-[4/5] w-full rounded-2xl object-cover object-[50%_45%] shadow-[0_40px_70px_rgba(9,13,22,.55)] ring-1 ring-white/10" />
            <div className="absolute -left-4 bottom-4 flex items-center gap-3 rounded-[10px] border border-white/10 bg-[#394054] px-4 py-3 shadow-[0_18px_40px_rgba(9,13,22,.45)] md:-left-8 lg:-left-11">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#8296cc]/20 text-[#a8b8e6]"><Heart size={17} fill="currentColor" /></span>
                <span className="flex flex-col gap-1"><b className="font-[Manrope] text-[11px] font-bold text-white">Be their second chance</b><small className="text-[9px] text-[#8e97ad]">Your kindness makes healing possible.</small></span>
            </div>
            <div className="absolute -right-4 top-2 flex h-[78px] w-[78px] rotate-[9deg] flex-col items-center justify-center rounded-full bg-[#5a678c] text-center font-[Manrope] text-[8px] font-extrabold leading-[1.5] tracking-[.12em] text-white outline outline-1 outline-offset-4 outline-[#5a678c] md:-right-6 md:h-[94px] md:w-[94px] md:text-[10px]">
                CARE<br />FOR ALL<br /><PawPrint size={20} />
            </div>
        </div>

        <div className="absolute bottom-4 left-[max(6.5vw,24px)] hidden items-center gap-3 text-[10px] tracking-[.08em] text-[#8e97ad] lg:flex">
            A little care can change an entire life <ArrowRight size={16} />
        </div>
    </section>
}
