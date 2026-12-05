import { ArrowRight, ChevronRight, Mail, MapPin, Phone } from 'lucide-react'
import { FacebookIcon, InstagramIcon, YouTubeIcon } from './BrandIcons'
import { address, email, mapUrl, phone as phoneNumber, phoneDisplay, socials, whatsapp } from '../constants'
import { btnWhatsAppSolid, em, heading, kicker, section } from '../ui'

const row = 'flex items-center gap-4 border-b border-white/10 py-4 text-[#f2f4fb]'
const badge = 'grid size-10 shrink-0 place-items-center rounded-full bg-white/10 text-[#a8b8e6]'
const socialIcons = { Instagram: InstagramIcon, Facebook: FacebookIcon, YouTube: YouTubeIcon }

export default function Contact() {
    return <section id="contact" className={`${section} bg-[#2f3546]`}>
        <div className={kicker}>11 / LET'S CONNECT</div>

        <div className="mt-6 grid gap-9 lg:grid-cols-2 lg:items-center lg:gap-[10%]">
            <div>
                <h2 className={`${heading} mb-5 text-[39px] md:text-[clamp(36px,4.3vw,57px)]`}>
                    Be a voice<br />for the <em className={em}>voiceless.</em>
                </h2>
                <p className="mb-7 max-w-[380px] text-[12px] leading-[1.9] text-[#aab3c9] md:text-[13px]">
                    Want to help, volunteer, share a concern or know more about our work? Reach out to the trust.
                </p>
                <a className={btnWhatsAppSolid} href={whatsapp('Hello Treat on Street Trust, I would like to know how I can help.')} target="_blank" rel="noreferrer">
                    Talk to us on WhatsApp <ArrowRight size={17} />
                </a>
            </div>

            <div>
                <a href={`tel:+91${phoneNumber}`} className={row}>
                    <span className={badge}><Phone size={18} /></span>
                    <div className="flex flex-1 flex-col gap-1"><small className="text-[9px] tracking-[.13em] text-[#8e97ad]">CALL US</small><b className="font-[Manrope] text-[13px] font-bold">{phoneDisplay}</b></div>
                    <ChevronRight size={15} className="text-[#a8b8e6]" />
                </a>
                <a href={`mailto:${email}`} className={row}>
                    <span className={badge}><Mail size={18} /></span>
                    <div className="flex min-w-0 flex-1 flex-col gap-1"><small className="text-[9px] tracking-[.13em] text-[#8e97ad]">EMAIL</small><b className="truncate font-[Manrope] text-[13px] font-bold">{email}</b></div>
                    <ChevronRight size={15} className="text-[#a8b8e6]" />
                </a>
                <a href={mapUrl} target="_blank" rel="noreferrer" className={row}>
                    <span className={badge}><MapPin size={18} /></span>
                    <div className="flex flex-1 flex-col gap-1"><small className="text-[9px] tracking-[.13em] text-[#8e97ad]">LOCATION</small><b className="font-[Manrope] text-[13px] font-bold">{address}</b></div>
                    <ChevronRight size={15} className="text-[#a8b8e6]" />
                </a>

                <div className="flex flex-wrap gap-5 pt-6">
                    {socials.map(({ label, href }) => {
                        const Icon = socialIcons[label]
                        return <a key={label} href={href} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[11px] text-[#aab3c9] transition hover:text-white">
                            <Icon size={16} /> {label}
                        </a>
                    })}
                </div>
            </div>
        </div>
    </section>
}
