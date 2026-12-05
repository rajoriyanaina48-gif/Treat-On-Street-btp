export const UPI = 'TREATONSTREET@SBI'
export const phone = '9887972610'
export const phoneDisplay = `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`
export const email = 'treatonstreet766@gmail.com'
export const address = 'Bharatpur, Rajasthan 321001'
export const mapUrl = 'https://www.google.com/maps/search/?api=1&query=Treat%20on%20Street%20Trust%20Bharatpur'
export const socials = [
    { label: 'Instagram', href: 'https://www.instagram.com/treatonstreetbtp/' },
    { label: 'Facebook', href: 'https://www.facebook.com/treatonstreetbtp' },
    { label: 'YouTube', href: 'https://youtube.com/@treatonstreetbtp' },
]
export const nav = [['About', 'about'], ['Our Work', 'work'], ['Animals', 'animals'], ['Report an animal', 'report'], ['Volunteer', 'volunteer'], ['Gallery', 'gallery'], ['Donate', 'donate']]
export const whatsapp = (text) => `https://wa.me/91${phone}${text ? `?text=${encodeURIComponent(text)}` : ''}`
