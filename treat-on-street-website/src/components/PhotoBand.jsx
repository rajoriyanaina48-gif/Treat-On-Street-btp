import { ArrowRight, Phone } from 'lucide-react'
import dogsPhoto from '../assets/dogs-volunteer.webp'
import { whatsapp } from '../constants'
import { btnPrimary, btnWhatsApp, em, kickerLight, padX } from '../ui'

export default function PhotoBand() {
    return <section className={`${padX} relative grid items-center gap-10 overflow-hidden border-y border-white/10 bg-[#262c3d] py-16 md:py-[84px] lg:grid-cols-[1.15fr_.85fr] lg:gap-[clamp(20px,4vw,60px)]`}>
        <div className="relative z-1 max-w-[640px]">
            <div className={`${kickerLight} mb-4`}>On every street</div>
            <h2 className="mb-4 font-[Manrope] text-[28px] font-bold leading-[1.14] tracking-[-.02em] text-white md:text-[clamp(28px,3.4vw,44px)]">
                They cannot ask for help.<br /><em className={em}>Someone has to notice.</em>
            </h2>
            <p className="mb-6 max-w-[46ch] text-[13px] leading-[1.8] text-[#aab3c9] md:text-[13.5px]">
                One call or WhatsApp message is often the difference between suffering and a rescue. If you see an animal in distress anywhere in Bharatpur, tell us where it is.
            </p>
            <div className="flex flex-wrap gap-3">
                <a className={btnPrimary} href="#report">Report an animal <ArrowRight size={16} /></a>
                <a className={btnWhatsApp} href={whatsapp()} target="_blank" rel="noreferrer"><Phone size={16} /> WhatsApp us</a>
            </div>
        </div>

        <div className="relative flex items-end justify-center">
            <img src={dogsPhoto} alt="A volunteer sitting on the ground with two rescued street dogs" loading="lazy" className="aspect-[4/5] w-full max-w-[280px] rounded-2xl object-cover object-[50%_45%] shadow-[0_30px_60px_rgba(9,13,22,.5)] lg:max-w-[330px] lg:-rotate-[1.4deg]" />
        </div>
    </section>
}
