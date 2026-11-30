/* Shared Tailwind class recipes — keeps every section visually consistent. */

export const padX = 'px-[max(6.5vw,24px)]'
export const section = `${padX} py-16 md:py-20 lg:py-[110px]`

export const kicker = 'flex items-center gap-2.5 text-[9.5px] font-extrabold uppercase tracking-[.22em] text-[#8e9bc4]'
export const kickerLight = 'flex items-center gap-2.5 text-[9.5px] font-extrabold uppercase tracking-[.22em] text-[#a8b8e6]'

export const heading = 'font-[Manrope] font-extrabold leading-[1.03] tracking-[-.04em] text-white text-balance'
export const em = 'not-italic text-[#a8b8e6]'

export const btn = 'inline-flex cursor-pointer items-center justify-center gap-3 rounded-[9px] px-5 py-4 text-xs font-bold transition duration-200 hover:-translate-y-0.5'
export const btnPrimary = `${btn} bg-[#5a678c] text-white hover:bg-[#6b7aa3]`
export const btnGhost = `${btn} border border-white/20 bg-white/5 text-white hover:bg-white hover:text-[#1f2432]`
export const btnWhatsApp = `${btn} border border-white/20 bg-white/5 text-white hover:border-[#25D366] hover:bg-[#25D366] active:border-[#1fae54] active:bg-[#1fae54]`
export const btnWhatsAppSolid = `${btn} bg-[#5a678c] text-white hover:bg-[#25D366] hover:text-[#0c2f19] hover:shadow-[0_10px_24px_rgba(37,211,102,.35)] active:bg-[#1fae54]`
export const textLink = 'inline-flex items-center gap-2 text-xs font-bold text-white/80 transition hover:text-white'

export const card = 'rounded-xl border border-white/10 bg-[#353c4f]'
export const cardHover = 'transition duration-300 hover:-translate-y-1 hover:border-[#a8b8e6]/35 hover:shadow-[0_22px_44px_rgba(9,13,22,.35)]'

export const field = 'w-full rounded-lg border border-white/10 bg-[#2a3141] px-3 py-3 text-xs text-white outline-none transition placeholder:text-[#5b6784] focus:border-[#8296cc] focus:ring-[3px] focus:ring-[#8296cc]/20'
export const label = 'flex flex-col gap-1.5 text-[10px] font-bold text-white/70'
export const note = 'text-[11px] leading-[1.7] text-[#8e97ad]'
