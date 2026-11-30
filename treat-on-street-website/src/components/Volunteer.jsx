import { ArrowRight, HeartHandshake, PawPrint, Users } from 'lucide-react'
import { whatsapp } from '../constants'
import { btnWhatsAppSolid, em, field, heading, kicker, label, section } from '../ui'

const perks = [
    { icon: HeartHandshake, text: 'Rescue support' },
    { icon: Users, text: 'Community outreach' },
    { icon: PawPrint, text: 'Feeding & care' },
]

const sendVolunteer = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const msg = `VOLUNTEER INTEREST\nName: ${f.get('name')}\nPhone: ${f.get('mobile')}\nCity: ${f.get('city')}\nArea of interest: ${f.get('interest')}\nAvailability: ${f.get('availability')}\nMessage: ${f.get('message')}`
    window.open(whatsapp(msg), '_blank', 'noopener,noreferrer')
}

export default function Volunteer() {
    return <section id="volunteer" className={`${section} bg-[#333a4c]`}>
        <div className={kicker}>08 / BE PART OF THE CHANGE</div>

        <div className="mt-6 grid gap-9 lg:grid-cols-[.85fr_1.15fr] lg:gap-[9%]">
            <div>
                <h2 className={`${heading} mt-0 mb-5 text-[40px] md:text-[clamp(40px,4.6vw,61px)]`}>
                    Give your time.<br /><em className={em}>Change a life.</em>
                </h2>
                <p className="max-w-[440px] text-[13px] leading-[1.9] text-[#aab3c9]">
                    You do not need to do everything. You can help by sharing verified rescue requests, supporting feeding drives, assisting with transport, or spreading awareness.
                </p>
                <div className="mt-7 grid gap-3">
                    {perks.map(({ icon: Icon, text }) => <span key={text} className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#353c4f] px-4 py-3 text-xs font-bold text-white/85">
                        <Icon size={19} className="text-[#a8b8e6]" /> {text}
                    </span>)}
                </div>
            </div>

            <form className="rounded-xl border border-white/10 bg-[#353c4f] p-5 md:p-8" onSubmit={sendVolunteer}>
                <h3 className="mb-1.5 font-[Manrope] text-xl font-extrabold text-white md:text-[22px]">Become a volunteer</h3>
                <p className="mb-6 text-[11px] text-[#8e97ad]">Tell us how you would like to help.</p>

                <div className="grid gap-x-3 md:grid-cols-2">
                    <label className={label}>Full name
                        <input className={field} name="name" placeholder="Your name" required />
                    </label>
                    <label className={label}>Mobile number
                        <input className={field} name="mobile" type="tel" placeholder="Phone number" required />
                    </label>
                </div>

                <label className={`${label} mt-4`}>City / area
                    <input className={field} name="city" placeholder="Your city or area" required />
                </label>

                <label className={`${label} mt-4`}>How would you like to help?
                    <select className={field} name="interest" required defaultValue="">
                        <option value="">Choose an area</option><option>Rescue coordination</option><option>Feeding & animal care</option><option>Transport support</option><option>Fundraising & donations</option><option>Social media & awareness</option><option>Veterinary / medical support</option><option>Other</option>
                    </select>
                </label>

                <label className={`${label} mt-4`}>Availability
                    <select className={field} name="availability" defaultValue="Weekends">
                        <option>Weekends</option><option>Weekdays</option><option>Flexible</option>
                    </select>
                </label>

                <label className={`${label} mt-4`}>Message (optional)
                    <textarea className={field} name="message" rows="2" placeholder="Tell us a little about yourself" />
                </label>

                <button className={`${btnWhatsAppSolid} mt-2 w-full`} type="submit">Register interest on WhatsApp <ArrowRight size={16} /></button>
                <small className="mt-3 block text-[9px] leading-[1.6] text-[#8e97ad]">This is an enquiry form, not a confirmed volunteer placement.</small>
            </form>
        </div>
    </section>
}
