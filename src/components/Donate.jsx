import { useState } from 'react'
import { Check, Copy, PawPrint, ArrowUpRight } from 'lucide-react'
import qr from '../assets/donation-qr.jpeg'
import { UPI } from '../constants'
import { em, heading, kickerLight, padX } from '../ui'

const amounts = [100, 500, 1000, 2500]
const payLink = (amount) => `upi://pay?pa=${UPI}&pn=${encodeURIComponent('Treat on Street Trust')}&am=${amount}&cu=INR`

const points = ['Rescue & emergency support', 'Treatment & medicines', 'Food and daily care', 'Safe recovery and shelter']

export default function Donate() {
    const [copied, setCopied] = useState(false)
    const copyUPI = async () => { try { await navigator.clipboard.writeText(UPI); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { window.prompt('Copy UPI ID', UPI) } }
    return <section id="donate" className={`${padX} relative grid items-center gap-11 overflow-hidden bg-[#262c3d] py-16 md:py-20 lg:grid-cols-[1.15fr_.75fr] lg:gap-[clamp(32px,6vw,86px)] lg:py-[105px]`}>
        <span className="pointer-events-none absolute -right-40 -top-44 size-[520px] rounded-full bg-[radial-gradient(circle,rgba(130,150,204,.22),transparent_65%)]" aria-hidden="true" />

        <div className="relative z-1">
            <div className={kickerLight}>10 / BE THE REASON THEY HEAL</div>
            <h2 className={`${heading} mt-5 mb-4 text-[38px] md:text-[clamp(38px,4.4vw,58px)]`}>
                Your support can<br />turn <em className={em}>pain into hope.</em>
            </h2>
            <p className="max-w-[44ch] text-[13px] leading-[1.9] text-[#aab3c9]">
                Rescue work needs a caring community. Your contribution can support the trust's efforts for animal rescue, treatment, food, medicines and safe care.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <span className="w-full text-[9px] font-extrabold uppercase tracking-[.18em] text-[#8e9bc4]">Choose an amount</span>
                {amounts.map((a) => <a key={a} href={payLink(a)} className="inline-flex flex-1 items-center justify-center gap-2 rounded-[11px] border border-white/15 bg-white/[.055] px-4 py-3 font-[Manrope] text-[13px] font-extrabold tracking-[.02em] text-[#f2f4fb] transition hover:-translate-y-0.5 hover:border-[#5a678c] hover:bg-[#5a678c] sm:flex-none">
                    ₹{a.toLocaleString('en-IN')}<ArrowUpRight size={14} className="opacity-55" />
                </a>)}
            </div>
            <p className="mt-2 mb-7 text-[10.5px] leading-[1.6] text-[#8e97ad]">Opens your UPI app with the amount filled in — nothing is auto-debited.</p>

            <div className="mb-7 grid gap-2.5 sm:grid-cols-2">
                {points.map((p) => <span key={p} className="flex items-center gap-2.5 rounded-[10px] border border-white/10 bg-[#353c4f] px-3.5 py-3 text-[11.5px] leading-[1.4] text-white/85">
                    <Check size={15} className="shrink-0 text-[#a8b8e6]" /> {p}
                </span>)}
            </div>

            <div className="grid gap-2 rounded-xl border border-white/10 bg-[#353c4f] p-4 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-x-4">
                <span className="text-[9px] font-extrabold uppercase tracking-[.16em] text-[#8e9bc4] sm:col-span-2">Or pay directly to the verified UPI ID</span>
                <b className="font-[Manrope] text-[15px] font-extrabold leading-tight tracking-[.03em] text-white sm:text-base">{UPI}</b>
                <button onClick={copyUPI} className="inline-flex cursor-pointer items-center gap-2 justify-self-start rounded-[9px] bg-[#5a678c] px-4 py-2.5 text-[10px] font-extrabold uppercase tracking-[.1em] text-white transition hover:bg-[#6b7aa3]">
                    {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? 'Copied' : 'Copy UPI'}
                </button>
            </div>
            <small className="mt-3.5 block max-w-[46ch] text-[10px] leading-[1.7] text-[#5b6784]">Always verify the recipient name shown in your UPI app before completing a payment.</small>
        </div>

        <div className="w-full max-w-[330px] justify-self-center rounded-[18px] border border-white/50 bg-[#f2f4fb] p-6 text-center text-[#1f2432] shadow-[0_34px_70px_rgba(9,13,22,.5)] md:max-w-[360px]">
            <div className="flex items-center justify-between">
                <span className="font-[Manrope] text-[9px] font-extrabold tracking-[.2em] text-[#5b6784]">SCAN &amp; SUPPORT</span>
                <span className="grid size-8 place-items-center rounded-full bg-[#5a678c] text-white"><PawPrint size={18} /></span>
            </div>
            <img src={qr} alt="Treat on Street Trust UPI QR code" className="mx-auto my-4 max-w-[236px] rounded-xl border border-[#dbe0ec] bg-white p-2" />
            <h3 className="mb-1.5 font-[Manrope] text-xl font-extrabold tracking-[-.02em] text-[#1f2432]">Make a difference today.</h3>
            <p className="text-[11.5px] leading-[1.7] text-[#4b5566]">Scan with any UPI app to contribute. Every amount helps us reach the next rescue.</p>
            <div className="mt-4 border-t border-[#dbe0ec] pt-3.5 font-[Manrope] text-[8.5px] font-extrabold tracking-[.19em] text-[#5b6784]">TREAT ON STREET TRUST · BHARATPUR</div>
        </div>
    </section>
}
