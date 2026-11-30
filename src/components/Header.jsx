import { useState } from 'react'
import { Heart, Menu, X, PawPrint, MapPin } from 'lucide-react'
import logo from '../assets/treat-on-street-official-logo.png'
import { nav } from '../constants'
import { padX } from '../ui'

const link = 'border-b border-white/10 py-3.5 text-xs font-semibold text-white/85 transition hover:text-[#a8b8e6] md:rounded-lg md:border-0 md:px-3 md:py-2.5 md:hover:bg-white/5 md:hover:text-white'
const cta = 'mt-3 flex items-center justify-center gap-2.5 rounded-[9px] bg-[#5a678c] px-5 py-3.5 text-xs font-bold text-white transition hover:bg-[#6b7aa3] md:mt-0'

export default function Header() {
    const [open, setOpen] = useState(false)
    return <>
        <div className={`${padX} flex h-[35px] items-center justify-between bg-[#1f2432] text-[10px] tracking-[.08em] text-white/70`}>
            <span className="flex items-center gap-2"><PawPrint size={14} /> Every street animal deserves a chance at life.</span>
            <span className="hidden items-center gap-2 sm:flex"><MapPin size={13} /> Bharatpur, Rajasthan</span>
        </div>
        <header className={`${padX} sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-white/10 bg-[#2f3546]/90 backdrop-blur-xl md:h-[94px]`}>
            <a href="#home" className="flex items-center gap-3 text-[#f2f4fb]">
                <img src={logo} alt="Treat on Street Trust logo" className="size-11 shrink-0 rounded-full bg-white object-contain p-1 ring-1 ring-white/25 md:size-[53px] md:p-[5px]" />
                <span className="flex flex-col gap-1">
                    <b className="font-[Manrope] text-[11px] font-extrabold tracking-[.13em] text-white md:text-[13px]">TREAT ON STREET</b>
                    <small className="text-[6px] tracking-[.12em] text-[#8e97ad] md:text-[7px]">ANIMAL PROTECTION &amp; EDUCATION TRUST</small>
                </span>
            </a>
            <nav className={open
                ? 'absolute inset-x-0 top-[72px] z-20 flex flex-col bg-[#2f3546] px-6 pb-6 pt-5 shadow-2xl md:static md:z-auto md:flex-row md:items-center md:gap-9 md:bg-transparent md:p-0 md:shadow-none'
                : 'hidden md:flex md:items-center md:gap-9'}>
                {nav.map(([t, id]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)} className={link}>{t}</a>)}
                <a className={cta} href="#donate" onClick={() => setOpen(false)}>Support a life <Heart size={15} /></a>
            </nav>
            <button className="cursor-pointer p-2 text-[#f2f4fb] md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
        </header>
    </>
}
