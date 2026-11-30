import { useState } from 'react'
import { ArrowDownRight, HandHeart, House, PawPrint, Syringe } from 'lucide-react'
import { cardHover, em, heading, kicker, section } from '../ui'

const steps = [
    { n: '01', icon: PawPrint, title: 'Rescue & relief', text: 'Responding to animals in distress and helping them get away from unsafe situations on the streets.' },
    { n: '02', icon: Syringe, title: 'Treatment & healing', text: 'Helping injured and sick animals receive medical attention and support through recovery.' },
    { n: '03', icon: House, title: 'Safe care & shelter', text: 'Providing care, nourishment and a safer environment while animals recover and rebuild strength.' },
    { n: '04', icon: HandHeart, title: 'Community & awareness', text: 'Encouraging people to notice, care and take action for animals who cannot ask for help.' },
]

export default function Work() {
    const [active, setActive] = useState(null)
    return <section id="work" className={`${section} bg-[#333a4c]`}>
        <div className={kicker}>02 / HOW WE HELP</div>

        <div className="mt-6 flex flex-col lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <h2 className={`${heading} mb-4 text-[39px] md:text-[clamp(36px,4.3vw,57px)] lg:mb-11`}>
                From the streets<br />to <em className={em}>safer tomorrows.</em>
            </h2>
            <p className="mb-6 max-w-[330px] text-[13px] leading-[1.9] text-[#aab3c9] lg:mb-[50px]">
                Every rescue is a journey. We work to make each step count — with care, commitment and a community that shows up.
            </p>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3">
            {steps.map(({ n, icon: Icon, title, text }, i) => {
                const on = active === n
                return <button key={n} type="button" aria-pressed={on} onClick={() => setActive(on ? null : n)}
                    className={`${cardHover} group relative flex cursor-pointer flex-col rounded-xl border p-5 text-left lg:min-h-[270px] lg:p-7 ${on
                        ? 'border-white bg-white'
                        : `border-white/10 hover:bg-[#3e4760] ${i === 0 ? 'bg-[#394054]' : 'bg-[#353c4f]'}`}`}>
                    <span className={`font-[Manrope] text-[10px] font-bold tracking-[.1em] transition-colors ${on ? 'text-[#8a93a8]' : 'text-[#8e97ad] group-hover:text-[#a8b8e6]'}`}>{n}</span>
                    <span className={`mt-5 grid size-11 place-items-center rounded-full transition-colors duration-300 lg:mt-7 ${on ? 'bg-[#1f2432]/10 text-[#3c4763]' : 'bg-white/[.07] text-[#a8b8e6] group-hover:bg-[#5a678c] group-hover:text-white'}`}><Icon size={20} /></span>
                    <span className={`mt-4 mb-2 font-[Manrope] text-[15px] font-bold transition-colors lg:mt-[18px] lg:text-base ${on ? 'text-[#1f2432]' : 'text-white'}`}>{title}</span>
                    <span className={`text-[11.5px] leading-[1.8] transition-colors lg:text-xs ${on ? 'text-[#4b5566]' : 'text-[#aab3c9] group-hover:text-[#d5dcf0]'}`}>{text}</span>
                    <span className={`absolute bottom-5 right-5 transition duration-300 ${on ? 'text-[#5a678c]' : 'text-[#8296cc] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white'}`}><ArrowDownRight size={18} /></span>
                </button>
            })}
        </div>
    </section>
}
