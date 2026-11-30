import cowPhoto from '../assets/street-cow.webp'
import catPhoto from '../assets/street-cat.webp'
import dogPhoto from '../assets/street-dog.webp'
import cowStreetPhoto from '../assets/animal-cow.webp'
import catStreetPhoto from '../assets/animal-cat-rescue.webp'
import monkeyPhoto from '../assets/animal-monkey-rescue.webp'
import { card, cardHover, em, heading, kicker, note, section } from '../ui'

const animals = [
    { photo: dogPhoto, name: 'Street dogs', where: 'Markets, bus stands, temple steps and quiet lanes.', help: 'Wound and injury care, feeding and sterilisation support.' },
    { photo: cowStreetPhoto, name: 'Cows & cattle', where: 'Roadsides, garbage points and open plots around the city.', help: 'Accident response, ambulance support and lifting equipment for fallen cattle.' },
    { photo: catStreetPhoto, name: 'Cats', where: 'Shopfronts, rooftops and narrow by-lanes where they shelter.', help: 'Rescuing cats that are trapped or injured, and caring for mothers with kittens.' },
    { photo: monkeyPhoto, name: 'Monkeys', where: 'Temple grounds, rooftops, roadside trees and market lanes across the city.', help: 'Rescuing monkeys hurt by power lines, traffic or falls, treating them until they can return to their troop.' },
]

export default function Animals() {
    return <section id="animals" className={`${section} relative overflow-hidden border-t border-white/10 bg-[#333a4c]`}>
        <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
            <img className="absolute -bottom-[5%] -right-[7%] w-[min(560px,58vw)] -rotate-[4deg] opacity-[.09] mix-blend-luminosity" src={cowPhoto} alt="" loading="lazy" />
            <img className="absolute -left-[3%] top-[15%] w-[min(300px,32vw)] rotate-[6deg] opacity-[.09] mix-blend-luminosity" src={catPhoto} alt="" loading="lazy" />
        </div>

        <div className="relative z-1">
            <div className={kicker}>03 / WHO WE MEET ON THE STREETS</div>

            <div className="mt-6 flex flex-col lg:flex-row lg:items-end lg:justify-between lg:gap-10">
                <h2 className={`${heading} mb-4 text-[39px] md:text-[clamp(36px,4.3vw,57px)] lg:mb-11`}>
                    Different lives.<br /><em className={em}>One shared street.</em>
                </h2>
                <p className="mb-6 max-w-[330px] text-[13px] leading-[1.9] text-[#aab3c9] lg:mb-[50px]">
                    Bharatpur's streets are home to many kinds of animals. This is where we usually meet them, and what the trust does when one of them is hurt or helpless.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {animals.map((a) => <article key={a.name} className={`${card} ${cardHover} flex flex-col gap-2.5 p-4`}>
                    <div className="relative mb-1 aspect-[4/5] overflow-hidden rounded-[10px] bg-[#2a3141]">
                        <img src={a.photo} alt={a.name + ' on the street'} loading="lazy" className="size-full object-cover object-[50%_38%]" />
                    </div>
                    <span className="font-[Manrope] text-[9px] font-bold uppercase tracking-[.14em] text-[#a8b8e6]">Where we find them</span>
                    <h3 className="font-[Manrope] text-[17px] font-bold text-white">{a.name}</h3>
                    <p className="text-[12.5px] leading-[1.6] text-[#aab3c9]">{a.where}</p>
                    <div className="mt-auto border-t border-white/10 pt-3 text-[11.5px] leading-[1.6] text-[#aab3c9]">
                        <b className="mb-1 block font-[Manrope] text-[9px] font-bold uppercase tracking-[.14em] text-[#f2f4fb]">How we help</b>
                        {a.help}
                    </div>
                </article>)}
            </div>

            <p className={`${note} mt-5`}>
                Photographs show the kind of street animals the trust is called to help. Actual rescue records are shared on WhatsApp and in the gallery further down this page.
            </p>
        </div>
    </section>
}
