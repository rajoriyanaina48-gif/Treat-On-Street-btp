import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { note } from '../ui'

const navBtn = 'grid size-9 cursor-pointer place-items-center rounded-full border border-white/15 bg-[#1f2432]/85 text-white backdrop-blur transition hover:bg-white hover:text-[#1f2432]'

export default function Lightbox({ items, index, onIndex, onClose }) {
    const [shown, setShown] = useState(false)
    const photo = items[index]

    const close = () => { setShown(false); setTimeout(onClose, 260) }
    const step = (dir) => onIndex((index + dir + items.length) % items.length)

    useEffect(() => {
        const frame = requestAnimationFrame(() => setShown(true))
        const onKey = (e) => {
            if (e.key === 'Escape') close()
            if (e.key === 'ArrowRight') step(1)
            if (e.key === 'ArrowLeft') step(-1)
        }
        window.addEventListener('keydown', onKey)
        document.body.classList.add('overflow-hidden')
        return () => {
            cancelAnimationFrame(frame)
            window.removeEventListener('keydown', onKey)
            document.body.classList.remove('overflow-hidden')
        }
    }, [index, items.length])

    return <div className="fixed inset-0 z-40" role="dialog" aria-modal="true" aria-label={photo.title}>
        <div onClick={close} className={`absolute inset-0 bg-[#0d1220]/75 backdrop-blur-sm transition-opacity duration-300 ${shown ? 'opacity-100' : 'opacity-0'}`} />

        <aside className={`absolute inset-y-0 right-0 flex w-full flex-col border-l border-white/10 bg-[#262c3d] shadow-[-30px_0_70px_rgba(5,9,17,.6)] transition-transform duration-300 ease-out md:max-w-[900px] ${shown ? 'translate-x-0' : 'translate-x-full'}`}>
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4">
                <div className="flex flex-col gap-1">
                    <span className="text-[9px] font-extrabold uppercase tracking-[.22em] text-[#8e9bc4]">Photo {index + 1} of {items.length}</span>
                    <h3 className="font-[Manrope] text-base font-extrabold leading-snug text-white">{photo.title}</h3>
                </div>
                <button type="button" onClick={close} aria-label="Close photo viewer" className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:bg-white hover:text-[#1f2432]">
                    <X size={17} />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 md:px-6 md:py-6">
                <div className="grid gap-5 md:grid-cols-[1.45fr_.55fr] md:items-start">
                    <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#1a1f2c]">
                        <img src={photo.src} alt={photo.title} className="mx-auto max-h-[44vh] w-full object-contain md:max-h-[56vh]" />
                        <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={`${navBtn} absolute left-2 top-1/2 -translate-y-1/2`}><ChevronLeft size={18} /></button>
                        <button type="button" onClick={() => step(1)} aria-label="Next photo" className={`${navBtn} absolute right-2 top-1/2 -translate-y-1/2`}><ChevronRight size={18} /></button>
                    </div>

                    <div className="flex flex-col gap-3">
                        <h4 className="font-[Manrope] text-[15px] font-bold leading-snug text-white">{photo.title}</h4>
                        <p className="text-[12.5px] leading-[1.85] text-[#aab3c9]">{photo.text}</p>
                        <p className={note}>Photographs shared by Treat on Street Trust.</p>
                    </div>
                </div>
            </div>

            <div className="flex gap-2 overflow-x-auto border-t border-white/10 bg-[#1f2432] px-4 py-3">
                {items.map((item, i) => <button key={item.title} type="button" onClick={() => onIndex(i)} aria-label={'View ' + item.title}
                    className={`h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-lg border transition ${i === index ? 'border-[#a8b8e6] opacity-100 ring-2 ring-[#8296cc]/40' : 'border-white/10 opacity-60 hover:opacity-100'}`}>
                    <img src={item.src} alt="" className="size-full object-cover" />
                </button>)}
            </div>
        </aside>
    </div>
}
