
import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import './tailwind.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import About from './components/About'
import Work from './components/Work'
import Animals from './components/Animals'
import PhotoBand from './components/PhotoBand'
import Impact from './components/Impact'
import Stories from './components/Stories'
import RescueMoments from './components/RescueMoments'
import Gallery from './components/Gallery'
import Report from './components/Report'
import Volunteer from './components/Volunteer'
import Adoption from './components/Adoption'
import Donate from './components/Donate'
import Contact from './components/Contact'
import LastCall from './components/LastCall'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Lightbox from './components/Lightbox'

function App() {
    const [viewer, setViewer] = useState(null)
    const openPhotos = (items, index) => setViewer({ items, index })
    return <div className="min-h-screen overflow-hidden bg-[#2f3546] selection:bg-[#8296cc] selection:text-[#1f2432]">
        <Header />
        <main>
            <Hero />
            <Ticker />
            <About />
            <Work />
            <Animals />
            <PhotoBand />
            <Impact />
            <Stories />
            <RescueMoments onOpenImage={openPhotos} />
            <Gallery onOpenImage={openPhotos} />
            <Report />
            <Volunteer />
            <Adoption />
            <Donate />
            <Contact />
            <LastCall />
        </main>
        <Footer />
        <FloatingWhatsApp />
        {viewer && <Lightbox items={viewer.items} index={viewer.index} onIndex={(index) => setViewer({ ...viewer, index })} onClose={() => setViewer(null)} />}
    </div>
}

createRoot(document.getElementById('root')).render(<App />)
