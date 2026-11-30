import vetTeamPhoto from '../assets/impact-vet-team.webp'
import puppySurgeryPhoto from '../assets/surgery-puppy.webp'
import theatrePhoto from '../assets/surgery-theatre.webp'
import cowHealedPhoto from '../assets/rescue-cow-healed.webp'
import bullTreatedPhoto from '../assets/rescue-bull-treated.webp'
import { em, note, section } from '../ui'

const moments = [
    { src: vetTeamPhoto, title: 'Treatment at the clinic', text: 'The team holds a rescued dog steady on the treatment table while it is examined.' },
    { src: puppySurgeryPhoto, title: 'Emergency procedure on a rescued puppy', text: 'A delicate procedure carried out on a small rescued animal, with the team working together.' },
    { src: theatrePhoto, title: 'Inside the operation theatre', text: 'A dog under surgery in the operating theatre, lit by the surgical lamp.' },
    { src: cowHealedPhoto, title: 'Cow: before and after', text: 'A cow photographed before treatment and again once the wound began to heal.', wide: true },
    { src: bullTreatedPhoto, title: 'Bull: before and after', text: 'A bull treated for a harness injury, shown before care and during recovery.', wide: true },
]

export default function RescueMoments({ onOpenImage }) {
    return <section className={`${section} border-t border-white/10 bg-[#2f3546]`}>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
            <h2 className="m-0 font-[Manrope] text-[25px] font-semibold leading-[1.15] tracking-[-.02em] text-white md:text-[clamp(25px,3.1vw,38px)]">
                Treatment, <em className="not-italic text-[#8296cc]">and recovery.</em>
            </h2>
            <p className="m-0 max-w-[38ch] text-[12.5px] leading-[1.8] text-[#aab3c9]">
                From emergency surgery to slow recoveries — the medical side of rescue work in Bharatpur.
            </p>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-3">
            {moments.map((moment, i) => <button key={moment.title} onClick={() => onOpenImage(moments, i)}
                className={`group relative cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-[#353c4f] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_34px_rgba(9,13,22,.4)] ${moment.wide ? 'sm:col-span-2 lg:col-span-3' : 'lg:col-span-2'}`}>
                <span className={`block overflow-hidden ${moment.wide ? 'aspect-[16/9] bg-[#1a1f2c]' : 'aspect-[4/5]'}`}>
                    <img src={moment.src} alt={moment.title} loading="lazy" className={`size-full transition duration-500 group-hover:scale-105 ${moment.wide ? 'object-contain' : 'object-cover object-top'}`} />
                </span>
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#1f2432]/95 to-transparent px-4 pb-3 pt-8 text-left text-[10px] font-bold uppercase tracking-[.08em] text-white transition duration-300 lg:translate-y-1.5 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                    {moment.title}
                </span>
            </button>)}
        </div>

        <p className={`${note} mt-5`}>Some photographs show injured animals and medical treatment. All images are shared by Treat on Street Trust.</p>
    </section>
}
