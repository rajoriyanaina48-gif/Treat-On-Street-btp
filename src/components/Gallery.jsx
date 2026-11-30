import { ArrowDownRight } from 'lucide-react'
import puppyPhoto from '../assets/gallery-volunteer-puppy.webp'
import vetTablePhoto from '../assets/impact-vet-team.webp'
import shelterDogsPhoto from '../assets/dogs-volunteer.webp'
import donationPhoto from '../assets/gallery-donation-drive.webp'
import awardPhoto from '../assets/gallery-award-celebration.webp'
import studentsBusPhoto from '../assets/gallery-students-bus.webp'
import teamGreenPhoto from '../assets/gallery-team-green.webp'
import volunteerCatPhoto from '../assets/gallery-volunteer-cat.webp'
import { em, heading, kicker, note, section } from '../ui'

const gallery = [
    { src: puppyPhoto, title: 'Volunteer & puppy', text: 'A volunteer holding a rescued puppy during a visit to the shelter.' },
    { src: studentsBusPhoto, title: 'School awareness drive', text: 'Students and the team together during an animal-protection awareness drive.' },
    { src: teamGreenPhoto, title: 'Our rescue team', text: 'The people who answer the rescue calls, at the shelter the trust works with.' },
    { src: vetTablePhoto, title: 'Veterinary care', text: 'Veterinarians and volunteers treating a rescued dog on the clinic table.' },
    { src: volunteerCatPhoto, title: 'Cat on a volunteer\u2019s shoulder', text: 'A rescued cat climbing onto the shoulder of a volunteer during a check-up.' },
    { src: shelterDogsPhoto, title: 'Shelter dogs & volunteer', text: 'A volunteer sitting with the shelter dogs during a visit.' },
    { src: awardPhoto, title: 'Recognition for the rescue work', text: 'The team being honoured at the Zee Rajasthan programme for its animal rescue work.' },
    { src: donationPhoto, title: 'Donation drive', text: 'Volunteers and students with the donated food and supplies at the shelter.' },
]

export default function Gallery({ onOpenImage }) {
    return <section id="gallery" className={`${section} bg-[#333a4c]`}>
        <div className={kicker}>06 / A GLIMPSE OF OUR JOURNEY</div>

        <div className="mt-6 flex flex-col lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <h2 className={`${heading} mb-4 text-[39px] md:text-[clamp(36px,4.3vw,57px)] lg:mb-10`}>
                Our work, <em className={em}>in focus.</em>
            </h2>
            <p className="mb-6 max-w-[290px] text-[13px] leading-[1.9] text-[#aab3c9] lg:mb-[46px]">Real photographs from rescues, treatment and awareness drives.</p>
        </div>

        <div className="columns-1 gap-3 sm:columns-2 lg:columns-3">
            {gallery.map((photo, i) => <button key={photo.title} type="button" onClick={() => onOpenImage(gallery, i)}
                className="group relative mb-3 block w-full cursor-pointer break-inside-avoid overflow-hidden rounded-xl border border-white/10 bg-[#2a3141] text-left transition duration-300 hover:border-[#a8b8e6]/45 hover:shadow-[0_18px_34px_rgba(9,13,22,.45)]">
                <img src={photo.src} alt={photo.title} loading="lazy" className="block h-auto w-full transition duration-500 group-hover:scale-[1.03]" />
                <span className="absolute bottom-3 right-3 flex items-center gap-2 rounded-lg bg-[#1f2432]/85 px-3 py-2 text-[10px] font-bold text-white backdrop-blur-sm transition duration-300 lg:translate-y-1.5 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                    {photo.title} <ArrowDownRight size={16} />
                </span>
            </button>)}
        </div>

        <p className={`${note} mt-4`}>Photographs shared by Treat on Street Trust. Every photo is shown in full, uncropped. Select any photo to open it in the side panel and browse the rest.</p>
    </section>
}
