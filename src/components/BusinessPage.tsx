import { ArrowDown, ArrowUpRight, Flower2, Instagram, MapPin, MessageCircle, Phone, Star } from 'lucide-react';
import type { ReactNode } from 'react';
import { business } from '../config/business';

export function BusinessHeader() {
  return <>
    <header className="topbar flex items-center justify-between">
      <a className="wordmark" href="#home" aria-label={`${business.name} home`}><Flower2 aria-hidden="true" size={21} /><span>{business.name}</span></a>
      {business.googleMapsUrl ? <a className="find-us-link" href="#location"><MapPin size={16} aria-hidden="true" />Find us<ArrowDown size={13} aria-hidden="true" /></a> : <span className="top-category">{business.category}</span>}
    </header>
    <section className="hero" aria-labelledby="hero-title">
      <div className="brand-art">
        <img className="logo" src={business.logo} alt={`${business.name} — ${business.category}`} width="1600" height="1600" fetchPriority="high" />
        <span className="art-caption">THOUGHTFULLY GIVEN. BEAUTIFULLY REMEMBERED.</span>
      </div>
      <div className="hero-copy">
        <p className="eyebrow"><span /> A WORLD OF FLOWERS & LITTLE JOYS</p>
        <h1 id="hero-title">{business.tagline.split('\n').map((line, index) => <span key={line} className={index ? 'italic' : ''}>{line}</span>)}</h1>
        <p className="description">{business.description}</p>
        <a href={`tel:${business.phoneInternational}`} className="primary-button"><Phone size={17} aria-hidden="true" /> Let’s make someone’s day <ArrowUpRight size={18} aria-hidden="true" /></a>
        <a href="#connect" className="explore-link">A little more of us <ArrowDown size={14} aria-hidden="true" /></a>
      </div>
    </section>
    {business.coverImage && <img className="cover" src={business.coverImage} alt={`${business.name} flower arrangements`} />}
  </>;
}

function TikTokIcon() {
  return <svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.5 2h-3v13.3a3.3 3.3 0 1 1-2.8-3.26V9a6.3 6.3 0 1 0 5.8 6.3V8.1A8.2 8.2 0 0 0 21 9.5v-3a4.5 4.5 0 0 1-4.5-4.5Z" /></svg>;
}
function FacebookIcon() {
  return <svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 22v-9h3l.5-4H14V7c0-1.16.32-2 2-2h2V1.4A24 24 0 0 0 15 1c-3 0-5 1.8-5 5v3H7v4h3v9h4Z" /></svg>;
}

export function SocialLinkButton({ href, title, description, icon, className }: { href: string; title: string; description: string; icon: ReactNode; className: string }) {
  if (!href) return null;
  return <a className={`social-card ${className}`} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${title} — ${description} (opens in a new tab)`}>
    <span className="social-icon">{icon}</span><span className="social-copy"><strong>{title}</strong><span>{description}</span></span><ArrowUpRight className="card-arrow" size={19} aria-hidden="true" />
  </a>;
}

export function SocialLinksSection() {
  return <section id="connect" className="connect-section" aria-labelledby="connect-title">
    <div className="section-heading"><div><p className="eyebrow">STAY A LITTLE CLOSER</p><h2 id="connect-title">Follow the flowers.</h2></div><p>Fresh blooms. Thoughtful gifts. A little inspiration.</p></div>
    <div className="social-grid">
      <SocialLinkButton href={business.instagramUrl} title="Instagram" description="Our floral diary" icon={<Instagram size={23} aria-hidden="true" />} className="instagram" />
      <SocialLinkButton href={business.tiktokUrl} title="TikTok" description="Little moments in bloom" icon={<TikTokIcon />} className="tiktok" />
      <SocialLinkButton href={business.facebookUrl} title="Facebook" description="Be part of our story" icon={<FacebookIcon />} className="facebook" />
    </div>
  </section>;
}

export function ContactSection() {
  return <section className="contact-section" aria-labelledby="contact-title"><div className="contact-intro"><span className="contact-flower"><Flower2 size={29} strokeWidth={1.2} aria-hidden="true" /></span><div><h2 id="contact-title">Something lovely starts with hello.</h2><p>For flowers, gifts, and your special moments.</p></div></div><div className="contact-actions"><a className="phone-link" href={`tel:${business.phoneInternational}`}><Phone size={16} aria-hidden="true" /><span>{business.phone}</span><ArrowUpRight size={16} aria-hidden="true" /></a>{business.whatsappNumber && <a className="phone-link" href={`https://wa.me/${business.whatsappNumber}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" /> WhatsApp <ArrowUpRight size={16} aria-hidden="true" /></a>}</div></section>;
}

export function LocationSection() {
  if (!business.googleMapsUrl && !business.googleReviewsUrl) return null;
  return <section id="location" className="location-section" aria-label="Visit and review us">
    {business.googleMapsUrl && <div className="location-card">
      <div className="location-symbol" aria-hidden="true"><MapPin size={44} strokeWidth={1.4} /><span /></div>
      <div className="location-copy">
        <p className="eyebrow">COME SAY HELLO</p>
        <h2>Visit our shop.</h2>
        <p className="location-name">{business.name} · {business.category}</p>
        <p className="location-description">{business.address || 'Your next lovely find is a visit away. Let us show you the way.'}</p>
      </div>
      <div className="location-action">
        <a className="directions-button" href={business.googleMapsUrl} target="_blank" rel="noopener noreferrer" aria-label={`Get directions to ${business.name} in Google Maps (opens in a new tab)`}><MapPin size={19} aria-hidden="true" />Get directions<ArrowUpRight size={19} aria-hidden="true" /></a>
        <span>Opens in Google Maps</span>
      </div>
    </div>}
    {business.googleReviewsUrl && <a className="phone-link" href={business.googleReviewsUrl} target="_blank" rel="noopener noreferrer"><Star size={18} aria-hidden="true" />Rate us on Google<ArrowUpRight size={16} aria-hidden="true" /></a>}
  </section>;
}

export function Footer() {
  return <footer><div className="footer-brand"><Flower2 size={17} aria-hidden="true" /><span>{business.name}</span></div><p>Made for moments that matter.</p><small>© {new Date().getFullYear()} {business.name}</small></footer>;
}
