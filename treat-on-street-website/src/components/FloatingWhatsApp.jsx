import { Phone } from 'lucide-react'
import { whatsapp } from '../constants'

export default function FloatingWhatsApp() {
    return <a className="fixed bottom-4 right-4 z-30 grid size-12 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_14px_30px_rgba(0,0,0,.35)] transition hover:scale-105 md:bottom-6 md:right-6"
        href={whatsapp()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <Phone size={21} />
    </a>
}
