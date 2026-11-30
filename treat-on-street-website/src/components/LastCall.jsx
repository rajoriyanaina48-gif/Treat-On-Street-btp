import { Heart, Sparkles } from 'lucide-react'
import { btnPrimary, em, heading } from '../ui'

export default function LastCall() {
    return <section className="bg-[#262c3d] px-5 py-16 text-center md:py-20">
        <div className="flex items-center justify-center gap-2.5 text-[10px] font-bold tracking-[.14em] text-[#8296cc]">
            <Sparkles size={16} /><span>Compassion looks good on everyone.</span>
        </div>
        <h2 className={`${heading} mt-6 mb-7 text-[39px] md:text-[clamp(36px,4.5vw,58px)]`}>
            Let's make the streets<br /><em className={em}>kinder, together.</em>
        </h2>
        <a href="#donate" className={btnPrimary}>Donate with love <Heart size={16} /></a>
    </section>
}
