import { Mail, MapPin, Phone } from 'lucide-react'
import { FacebookIcon, InstagramIcon, YouTubeIcon } from './BrandIcons'
import logo from '../assets/treat-on-street-official-logo.png'
import { UPI, address, email, mapUrl, nav, phone as phoneNumber, phoneDisplay, socials, whatsapp } from '../constants'
import { padX } from '../ui'

const columnHead = 'text-[9px] font-extrabold uppercase tracking-[.2em] text-[#8e9bc4]'
const link = 'text-[11.5px] leading-[1.7] text-[#aab3c9] transition hover:text-white'
const socialBtn = 'grid size-9 place-items-center rounded-full border border-white/15 bg-white/5 text-[#d5dcf0] transition duration-300 hover:-translate-y-0.5 hover:border-[#a8b8e6]/50 hover:bg-white hover:text-[#1f2432]'
const contactRow = 'group flex items-start gap-2.5 text-[11.5px] leading-[1.7] text-[#aab3c9] transition hover:text-white'

const socialIcons = { Instagram: InstagramIcon, Facebook: FacebookIcon, YouTube: YouTubeIcon }

export default function Footer() {
    return <footer className={`${padX} border-t border-white/10 bg-[#1f2432] pb-6 pt-12 md:pt-14`}>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_.75fr] lg:gap-14">
            <div>
                <div className="flex items-center gap-3.5">
                    <img src={logo} alt="Treat on Street Trust logo" loading="lazy"
                        className="size-14 shrink-0 rounded-full bg-white object-contain p-[7px] shadow-[0_10px_24px_rgba(0,0,0,.35)] ring-1 ring-white/25" />
                    <div className="flex flex-col gap-1">
                        <b className="font-[Manrope] text-[13px] font-extrabold tracking-[.13em] text-white">TREAT ON STREET TRUST</b>
                        <span className="text-[9.5px] text-[#7f8aa3]">Animal protection &amp; education · Bharatpur</span>
                    </div>
                </div>

                <p className="mt-5 max-w-[36ch] text-[11.5px] leading-[1.8] text-[#aab3c9]">
                    For the ones who cannot ask. For the lives that still deserve a chance.
                </p>

                <div className="mt-5 flex flex-wrap gap-2.5">
                    {socials.map(({ label, href }) => {
                        const Icon = socialIcons[label]
                        return <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label} className={socialBtn}>
                            <Icon size={16} />
                        </a>
                    })}
                    <a href={whatsapp('Hello Treat on Street Trust, I would like to know how I can help.')} target="_blank" rel="noreferrer" aria-label="WhatsApp" title="WhatsApp" className={socialBtn}>
                        <Phone size={16} />
                    </a>
                </div>
            </div>

            <div>
                <h3 className={columnHead}>Reach us</h3>
                <div className="mt-4 flex flex-col gap-3.5">
                    <a href={`tel:+91${phoneNumber}`} className={contactRow}>
                        <Phone size={14} className="mt-0.5 shrink-0 text-[#a8b8e6]" />
                        {phoneDisplay}
                    </a>
                    <a href={`mailto:${email}`} className={contactRow}>
                        <Mail size={14} className="mt-0.5 shrink-0 text-[#a8b8e6]" />
                        <span className="break-all">{email}</span>
                    </a>
                    <a href={mapUrl} target="_blank" rel="noreferrer" className={contactRow}>
                        <MapPin size={14} className="mt-0.5 shrink-0 text-[#a8b8e6]" />
                        <span>{address}<br /><span className="text-[10px] text-[#7f8aa3] underline decoration-white/20 underline-offset-2 group-hover:text-[#a8b8e6]">Open in Maps</span></span>
                    </a>
                </div>
            </div>

            <div>
                <h3 className={columnHead}>Explore</h3>
                <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-1">
                    {nav.map(([label, id]) => <a key={id} href={`#${id}`} className={link}>{label}</a>)}
                </div>
            </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-5 text-[9.5px] leading-[1.7] text-[#8e97ad] sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} Treat on Street Trust. All rights reserved.</span>
            <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span>UPI · <b className="font-bold text-[#aab3c9]">{UPI}</b></span>
                <a href="#home" className="transition hover:text-white">Back to top ↑</a>
            </span>
        </div>
    </footer>
}
