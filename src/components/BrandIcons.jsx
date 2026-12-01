/* Brand icons are not part of the current lucide export set, so they are inlined here.
   Every size/colour comes from Tailwind utilities or the `size` prop — no extra CSS. */

export function InstagramIcon({ size = 16, className = '' }) {
    return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
}

export function FacebookIcon({ size = 16, className = '' }) {
    return <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" className={className}>
        <path d="M13.4 21.5v-7.6h2.55l.4-3H13.4V8.98c0-.87.24-1.46 1.49-1.46h1.6V4.83c-.28-.04-1.23-.12-2.34-.12-2.31 0-3.9 1.41-3.9 4v2.19H7.7v3h2.54v7.6z" />
    </svg>
}

export function YouTubeIcon({ size = 16, className = '' }) {
    return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true" className={className}>
        <rect x="2.5" y="5.2" width="19" height="13.6" rx="4" />
        <path d="M10.4 9.4 15 12l-4.6 2.6V9.4Z" fill="currentColor" stroke="none" />
    </svg>
}
