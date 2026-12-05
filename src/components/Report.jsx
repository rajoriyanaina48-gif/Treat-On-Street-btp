import { AlertCircle, ArrowRight, Send } from 'lucide-react'
import { phoneDisplay, whatsapp } from '../constants'
import { btnWhatsAppSolid, em, field, heading, kicker, label, section, textLink } from '../ui'

const sendReport = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const msg = `URGENT ANIMAL RESCUE REPORT\nAnimal: ${f.get('animal')}\nLocation: ${f.get('location')}\nCondition: ${f.get('condition')}\nReporter: ${f.get('name')}\nPhone: ${f.get('mobile')}\nDetails: ${f.get('details')}\n\nI can share the animal photo on WhatsApp.`
    window.open(whatsapp(msg), '_blank', 'noopener,noreferrer')
}

export default function Report() {
    return <section id="report" className={`${section} bg-[#2f3546]`}>
        <div className={kicker}>07 / NEED HELP FOR AN ANIMAL?</div>

        <div className="mt-6 grid gap-9 lg:grid-cols-[.85fr_1.15fr] lg:gap-[9%]">
            <div>
                <h2 className={`${heading} mt-0 mb-5 text-[40px] md:text-[clamp(40px,4.6vw,61px)]`}>
                    See an animal<br />in <em className={em}>distress?</em>
                </h2>
                <p className="max-w-[440px] text-[13px] leading-[1.9] text-[#aab3c9]">
                    Share the animal’s location and condition with our team. For urgent cases, call or WhatsApp directly. Please do not put yourself or the animal at risk while approaching.
                </p>
                <div className="mt-7 flex max-w-[420px] items-start gap-3 rounded-[10px] border border-white/10 bg-[#2a3141] p-4 text-[#8296cc]">
                    <AlertCircle className="shrink-0" />
                    <span className="flex flex-col gap-1.5 text-[#aab3c9]">
                        <b className="font-[Manrope] text-xs font-bold text-[#f2f4fb]">For emergencies</b>
                        <small className="text-[10px] leading-[1.6] text-[#8e97ad]">Call {phoneDisplay}. A form submission does not guarantee immediate rescue or dispatch.</small>
                    </span>
                </div>
                <a className={`${textLink} mt-6`} href={whatsapp()} target="_blank" rel="noreferrer">Open WhatsApp directly <ArrowRight size={16} /></a>
            </div>

            <form className="rounded-xl border border-white/10 bg-[#353c4f] p-5 md:p-8" onSubmit={sendReport}>
                <h3 className="mb-1.5 font-[Manrope] text-xl font-extrabold text-white md:text-[22px]">Report an injured animal</h3>
                <p className="mb-6 text-[11px] text-[#8e97ad]">Fill in the details and continue to WhatsApp.</p>

                <div className="grid gap-x-3 md:grid-cols-2">
                    <label className={label}>Animal type
                        <select className={field} name="animal" required defaultValue="">
                            <option value="">Select animal</option><option>Dog</option><option>Cat</option><option>Cow / cattle</option><option>Bird</option><option>Other</option>
                        </select>
                    </label>
                    <label className={label}>Your name
                        <input className={field} name="name" placeholder="Your name" required />
                    </label>
                </div>

                <label className={`${label} mt-4`}>Exact location
                    <input className={field} name="location" placeholder="Area, landmark, city" required />
                </label>

                <label className={`${label} mt-4`}>Animal's condition
                    <select className={field} name="condition" required defaultValue="">
                        <option value="">Select condition</option><option>Injured / bleeding</option><option>Sick / weak</option><option>Accident case</option><option>Trapped / unable to move</option><option>Needs food / water</option><option>Other</option>
                    </select>
                </label>

                <div className="mt-4 grid gap-x-3 md:grid-cols-2">
                    <label className={label}>Mobile number
                        <input className={field} name="mobile" type="tel" placeholder="Your contact number" required />
                    </label>
                    <label className={label}>Photo (optional)
                        <input className={`${field} p-2 text-[10px]`} name="photo" type="file" accept="image/*" />
                    </label>
                </div>

                <label className={`${label} mt-4`}>Additional details
                    <textarea className={field} name="details" rows="3" placeholder="Describe what happened and any nearby landmark" />
                </label>

                <button className={`${btnWhatsAppSolid} mt-2 w-full`} type="submit">Send report on WhatsApp <Send size={16} /></button>
                <small className="mt-3 block text-[9px] leading-[1.6] text-[#8e97ad]">If you select a photo, attach it manually in the WhatsApp chat after it opens.</small>
            </form>
        </div>
    </section>
}
