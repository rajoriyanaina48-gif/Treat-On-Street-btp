import { useEffect, useState } from 'react'
import { ArrowRight, X } from 'lucide-react'
import reportPage3 from '../assets/WhatsApp Image 2026-11-21 at 5.54.08 PM (2).jpeg'
import reportPage4 from '../assets/WhatsApp Image 2026-11-21 at 5.54.08 PM (3).jpeg'
import { em, heading, kicker, note, section } from '../ui'

const pages = [
    {
        src: reportPage3,
        title: 'The rescue work, in their own words',
        label: 'View original story page',
        alt: 'Original story page shared by Treat on Street Trust',
        body: 'A page from the publication shared by Treat on Street Trust, describing the rescues the team carried out and the animals it helped — kept exactly as the organisation wrote it.',
    },
    {
        src: reportPage4,
        title: 'Activities and rescues through the year',
        label: 'View original activity page',
        alt: 'Original activity and rescue story page shared by Treat on Street Trust',
        body: 'An activity page shared directly by the trust, covering rescue calls, treatment and the day-to-day care work across the city.',
    },
]

export default function Stories() {
    const [index, setIndex] = useState(null)
    const [open, setOpen] = useState(false)

    const close = () => { setOpen(false); setTimeout(() => setIndex(null), 300) }

    useEffect(() => {
        if (index === null) return
        const frame = requestAnimationFrame(() => setOpen(true))
        const onKey = (e) => { if (e.key === 'Escape') close() }
        window.addEventListener('keydown', onKey)
        document.body.classList.add('overflow-hidden')
        return () => {
            cancelAnimationFrame(frame)
            window.removeEventListener('keydown', onKey)
            document.body.classList.remove('overflow-hidden')
        }
    }, [index])

    const story = index === null ? null : pages[index]

    return <section className={`${section} bg-[#2f3546]`}>
        <div className={kicker}>05 / REAL STORIES SHARED BY THE TRUST</div>

        <div className="mt-6 flex flex-col lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <h2 className={`${heading} mb-4 text-[39px] md:text-[clamp(36px,4.3vw,57px)] lg:mb-11`}>
                Real work.<br /><em className={em}>Real stories.</em>
            </h2>
            <p className="mb-6 max-w-[290px] text-[13px] leading-[1.9] text-[#aab3c9] lg:mb-[46px]">
                These are pages from the publication and activity material shared directly by Treat on Street Trust. Open a page to read the story beside the site.
            </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
            {pages.map((page, i) => <button key={page.title} type="button" onClick={() => setIndex(i)} aria-haspopup="dialog"
                className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-white/10 bg-[#394054] text-left transition duration-300 hover:-translate-y-1 hover:border-[#a8b8e6]/40 hover:shadow-[0_22px_44px_rgba(9,13,22,.35)]">
                <span className="relative block h-[260px] overflow-hidden bg-[#2a3141] p-3 md:h-[340px]">
                    <img src={page.src} alt={page.alt} loading="lazy" className="size-full object-contain transition duration-500 group-hover:scale-[1.03]" />
                    <span className="absolute inset-x-3 bottom-3 rounded-[8px] bg-[#1f2432]/85 px-3 py-2 text-center text-[10px] font-bold tracking-[.06em] text-[#f2f4fb] opacity-0 backdrop-blur transition duration-300 group-hover:opacity-100">
                        Open story
                    </span>
                </span>
                <span className="flex items-center justify-between px-4 py-4 text-[11px] font-bold text-[#f2f4fb]">
                    {page.label} <ArrowRight size={15} className="transition group-hover:translate-x-1" />
                </span>
            </button>)}
        </div>

        <p className={`${note} mt-4`}>Original supplied pages are shown without rewriting or inventing individual case details.</p>

        {story && <div className="fixed inset-0 z-40" role="dialog" aria-modal="true" aria-label={story.title}>
            <div onClick={close} className={`absolute inset-0 bg-[#0d1220]/70 backdrop-blur-sm transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`} />
            <aside className={`absolute inset-y-0 right-0 flex w-full max-w-[540px] flex-col border-l border-white/10 bg-[#262c3d] shadow-[-30px_0_60px_rgba(5,9,17,.55)] transition-transform duration-300 ease-out ${open ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4">
                    <div className="flex flex-col gap-1.5">
                        <span className="text-[9px] font-extrabold uppercase tracking-[.22em] text-[#8e9bc4]">Story {index + 1} of {pages.length}</span>
                        <h3 className="font-[Manrope] text-[17px] font-extrabold leading-snug text-white">{story.title}</h3>
                    </div>
                    <button type="button" onClick={close} aria-label="Close story" className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:bg-white hover:text-[#1f2432]">
                        <X size={17} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto px-5 py-5">
                    <img src={story.src} alt={story.alt} className="w-full rounded-xl border border-white/10 bg-white object-contain" />
                    <p className="mt-4 text-[12.5px] leading-[1.85] text-[#aab3c9]">{story.body}</p>
                    <p className={`${note} mt-3`}>Shared with us by the trust. Tap outside this panel or press Esc to close.</p>
                </div>
            </aside>
        </div>}
    </section>
}
