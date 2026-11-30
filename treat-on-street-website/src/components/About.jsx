import { ArrowRight, Heart, ShieldCheck, Stethoscope } from 'lucide-react'
import { em, heading, kicker, section } from '../ui'

const values = [
    { icon: Heart, title: 'Compassion first', text: 'Every animal deserves kindness, patience and respect.' },
    { icon: Stethoscope, title: 'Care that heals', text: 'Support for injured and unwell animals through treatment and recovery.' },
    { icon: ShieldCheck, title: 'Safety always', text: 'A commitment to protection, comfort and responsible care.' },
]

export default function About() {
    return <section id="about" className={`${section} bg-[#2f3546]`}>
        <div className={kicker}>01 / WHO WE ARE</div>

        <div className="mt-6 grid gap-5 lg:mt-0 lg:grid-cols-2 lg:gap-[9%] lg:pt-6">
            <h2 className={`${heading} text-[39px] md:text-[clamp(36px,4.3vw,57px)] lg:mt-6`}>
                Because <em className={em}>every life</em><br />matters. No exceptions.
            </h2>
            <div className="max-w-[510px] lg:pt-7">
                <p className="font-[Manrope] text-base font-medium leading-[1.65] text-white md:text-lg">
                    Treat on Street Trust is an animal welfare initiative based in Bharatpur, Rajasthan, working to make the streets safer for animals who need help.
                </p>
                <p className="mt-5 text-[13px] leading-[1.9] text-[#aab3c9]">
                    From the first rescue call to treatment, recovery and safe care, our purpose is simple: to give every animal a chance to live with dignity, comfort and compassion.
                </p>
                <a href="#work" className="mt-5 inline-flex items-center gap-2 border-b border-[#8296cc] pb-2 text-xs font-bold text-[#f2f4fb] transition hover:text-white">
                    See what we do <ArrowRight size={16} />
                </a>
            </div>
        </div>

        <div className="mt-12 grid gap-7 border-t border-white/10 pt-7 lg:mt-20 lg:grid-cols-3 lg:gap-11 lg:pt-10">
            {values.map(({ icon: Icon, title, text }) => <article key={title} className="flex max-w-[270px] flex-col">
                <span className="grid size-11 place-items-center rounded-full bg-white/[.07] text-[#a8b8e6]"><Icon size={20} /></span>
                <h3 className="mt-4 mb-2 font-[Manrope] text-[17px] font-bold text-white lg:mt-[18px]">{title}</h3>
                <p className="text-xs leading-[1.8] text-[#aab3c9]">{text}</p>
            </article>)}
        </div>
    </section>
}
