import { ArrowDownRight } from 'lucide-react'
import puppyPhoto from '../assets/rescue-puppy.webp'
import treatmentPhoto from '../assets/rescue-treatment.webp'
import vetTablePhoto from '../assets/rescue-vet-table.webp'
import shelterDogsPhoto from '../assets/rescue-shelter-dogs.webp'
import teamPhoto from '../assets/rescue-team.webp'
import awarenessPhoto from '../assets/rescue-awareness.webp'
import donationPhoto from '../assets/rescue-donation.webp'

const gallery = [puppyPhoto, treatmentPhoto, vetTablePhoto, shelterDogsPhoto, teamPhoto, awarenessPhoto, donationPhoto]
const galleryLabels = ['Volunteer & puppy', 'Street treatment', 'Veterinary care', 'Shelter dogs', 'Our rescue team', 'School awareness', 'Donation drive']

export default function Gallery({ onOpenImage }) {
    return <section className="gallery-section section-pad" id="gallery"><div className="section-kicker">06 / A GLIMPSE OF OUR JOURNEY</div><div className="gallery-heading"><h2>Our work, <em>in focus.</em></h2><p>Real photographs from rescues, treatment and awareness drives.</p></div><div className="gallery-grid">{gallery.map((src, i) => <button className={'gallery-item g' + i} key={src} onClick={() => onOpenImage(src)}><img src={src} alt={galleryLabels[i]} /><span>{galleryLabels[i]} <ArrowDownRight size={16} /></span></button>)}</div><p className="gallery-caption">Photographs shared by Treat on Street Trust. Select any image to view it larger.</p></section>
}
