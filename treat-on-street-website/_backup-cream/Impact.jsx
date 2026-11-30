import { Activity, ArrowRight } from 'lucide-react'
import reportPage3 from '../assets/rescue-vet-table.webp'

export default function Impact() {
    return <section className="impact-section" id="impact"><div className="impact-photo"><img src={reportPage3} alt="Veterinary team treating a rescued street dog" /><div className="photo-caption">Real rescues, photographed by our team.</div></div><div className="impact-copy"><div className="section-kicker light">04 / OUR IMPACT</div><div className="impact-number">13,000<span>+</span></div><h2>Rescues. <em>Real lives.</em><br />A reason to keep going.</h2><p>Every number represents an animal who mattered — a life that deserved help, care and a chance. This journey is powered by compassion and people who choose to make a difference.</p><a className="btn btn-light" href="#donate">Be part of the next rescue <ArrowRight size={17} /></a><div className="impact-foot"><span><Activity size={17} /> 13,000+ rescues shared by the trust</span><span>BHARATPUR, RAJASTHAN</span></div></div></section>
}
