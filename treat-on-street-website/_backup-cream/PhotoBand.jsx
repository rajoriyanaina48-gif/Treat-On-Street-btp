import { ArrowRight, Phone } from 'lucide-react'
import dogPhoto from '../assets/rescue-shelter-dogs.webp'
import { whatsapp } from '../constants'

export default function PhotoBand() {
    return <section className="photo-band"><div className="photo-band-inner"><div className="section-kicker light">On every street</div><h2>They cannot ask for help.<br /><em>Someone has to notice.</em></h2><p>One call or WhatsApp message is often the difference between suffering and a rescue. If you see an animal in distress anywhere in Bharatpur, tell us where it is.</p><div className="photo-band-actions"><a className="btn btn-dark" href="#report">Report an animal <ArrowRight size={16} /></a><a className="btn btn-light" href={whatsapp()} target="_blank" rel="noreferrer"><Phone size={16} /> WhatsApp us</a></div></div><div className="photo-band-art"><img src={dogPhoto} alt="Shelter dogs greeting a volunteer" loading="lazy" /></div></section>
}
