import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { createClient } from '@supabase/supabase-js'
import { PawPrint, Menu, X, ArrowRight, Heart, Scissors, Bath, Sun, Clock3, MapPin, Phone, Mail, CheckCircle2, Star, Sparkles } from 'lucide-react'
import './styles.css'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null

const services = [
  { id: 'bath', icon: Bath, name: 'Bubbly Bath & Brush', price: 4000, description: 'A lovely warm shampoo wash, fluffy blow-dry and gentle ear cleaning.', tag: 'Fresh & fluffy' },
  { id: 'groom', icon: Scissors, name: 'Royal Haircut & Nail Trim', price: 6500, description: 'A full styling trim finished with a careful, gentle nail clip.', tag: 'Our royal treatment' },
  { id: 'play', icon: Sun, name: 'All-Day Play Pass', price: 5000, description: 'Supervised indoor and outdoor play with toys, treats and new friends.', tag: 'Play all day' },
  { id: 'puppy', icon: Heart, name: 'Puppy Starter Package', price: 8000, description: 'Bath, brush and nail trim, plus a free squeaky toy for your little pal.', tag: 'A little welcome gift' },
]
const money = amount => '₦' + amount.toLocaleString('en-NG')

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedService, setSelectedService] = useState('Bubbly Bath & Brush')
  const [form, setForm] = useState({ owner_name: '', pet_name: '', pet_type: 'Dog', service: 'Bubbly Bath & Brush', preferred_date: '', phone: '', notes: '' })
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  const update = event => setForm(current => ({ ...current, [event.target.name]: event.target.value }))
  const chooseService = name => {
    setSelectedService(name)
    setForm(current => ({ ...current, service: name }))
    document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' })
  }
  const submitBooking = async event => {
    event.preventDefault()
    if (!supabase) {
      setStatus('Online booking is being set up. Please call us to arrange your visit.')
      return
    }
    setSending(true)
    setStatus('')
    const { error } = await supabase.from('bookings').insert([form])
    setSending(false)
    if (error) setStatus('Sorry, we could not send your request. Please try again or call us.')
    else {
      setStatus('Your booking request has been sent! We will contact you to confirm.')
      setForm({ owner_name: '', pet_name: '', pet_type: 'Dog', service: selectedService, preferred_date: '', phone: '', notes: '' })
    }
  }

  React.useEffect(() => {
    if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}))
  }, [])

  const closeMenu = () => setMenuOpen(false)
  return <>
    <div className="announcement"><PawPrint size={15}/> A little pampering goes a long way. <span>Now welcoming furry friends in Lekki!</span></div>
    <header className="header">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark"><PawPrint size={25}/></span><span>paws<span className="amp">&</span>play<small>PET SPA • LEKKI</small></span></a>
      <button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'}>
        <a href="#home" onClick={closeMenu}>Home</a><a href="#about" onClick={closeMenu}>About us</a><a href="#services" onClick={closeMenu}>Services</a><a href="#contact" onClick={closeMenu}>Contact</a>
        <a className="nav-cta" href="#booking" onClick={closeMenu}>Book a visit <ArrowRight size={16}/></a>
      </nav>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={15}/> THEIR HAPPY PLACE IN LEKKI</div>
          <h1>Big love for<br/> <span>little paws.</span></h1>
          <p className="hero-lead">Happy pets, clean paws, wagging tails!</p>
          <p className="hero-text">From bubbly baths to tail-wagging play days, your furry family deserves care that feels like a cuddle.</p>
          <div className="hero-actions"><a className="button button-primary" href="#booking">Book your pet's visit <ArrowRight size={18}/></a><a className="text-link" href="#services">Explore our services</a></div>
          <div className="hero-note"><span className="avatar-paws"><PawPrint size={18}/></span><span><strong>Gentle hands. Happy hearts.</strong><small>Every pet is treated like royalty.</small></span></div>
        </div>
        <div className="hero-art">
          <div className="hero-image-wrap"><img src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=1000&q=85" alt="A happy golden dog ready for a day of pampering"/></div>
          <div className="floating-note note-top"><span>♡</span> Lots of love, always</div>
          <div className="floating-note note-bottom"><span className="sun-icon">✦</span><div><strong>Good clean fun!</strong><small>Baths • Grooming • Daycare</small></div></div>
          <span className="decor decor-one">✳</span><span className="decor decor-two">✦</span>
        </div>
      </section>

      <section className="trust-strip"><div><Heart/><span><strong>Kind & gentle care</strong><small>Comfort comes first</small></span></div><div><Sparkles/><span><strong>Fresh & fabulous</strong><small>From nose to tail</small></span></div><div><Sun/><span><strong>Playtime & cuddles</strong><small>Happy days guaranteed</small></span></div></section>

      <section className="section about-section" id="about">
        <div className="about-image"><img src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=900&q=85" alt="A small fluffy dog enjoying gentle grooming"/><div className="image-sticker"><Heart size={19} fill="currentColor"/><span>Pets first.<br/>Always.</span></div></div>
        <div className="about-copy"><div className="eyebrow">A LITTLE ABOUT US</div><h2>More than a spa.<br/><span>A second home.</span></h2><p>At Paws & Play, we treat every dog and cat like royalty. Whether your pet needs a bubbly bath, a fresh haircut, or a fun place to play while you are at school or work, our gentle team makes sure they feel safe and loved.</p><p>We believe the best days are full of clean coats, kind cuddles and happy tail wags. Come on in — there's always room for one more paw!</p><a className="text-link" href="#booking">Come say hello <ArrowRight size={17}/></a></div>
      </section>

      <section className="services-section section" id="services">
        <div className="section-heading"><div><div className="eyebrow">THE GOOD STUFF</div><h2>A treat for every<br/><span>kind of companion.</span></h2></div><p>Pick a little refresh, a full royal makeover or a whole day of fun. We've got your best friend covered.</p></div>
        <div className="service-grid">{services.map((service, index) => { const Icon = service.icon; return <article className={'service-card card-' + index} key={service.id}><div className="service-top"><span className="service-icon"><Icon size={25}/></span><span className="service-tag">{service.tag}</span></div><h3>{service.name}</h3><p>{service.description}</p><div className="service-bottom"><strong>{money(service.price)}</strong><button onClick={() => chooseService(service.name)} aria-label={'Book ' + service.name}>Book this <ArrowRight size={16}/></button></div></article> })}</div>
        <p className="price-note">All prices are in Nigerian Naira. We'll confirm your pet's needs before the appointment.</p>
      </section>

      <section className="love-banner"><div className="love-icon"><PawPrint size={29}/></div><div><div className="eyebrow">A HAPPY PET IS A HAPPY HOME</div><h2>Ready for some <span>paw-some</span> fun?</h2><p>Let's make your pet's next day their best day.</p></div><a className="button button-light" href="#booking">Let's book a visit <ArrowRight size={18}/></a><span className="banner-spark">✳</span></section>

      <section className="booking-section section" id="booking">
        <div className="booking-copy"><div className="eyebrow">YOUR PET'S DAY OUT</div><h2>Save a spot<br/>for your <span>bestie.</span></h2><p>Tell us a little about your furry friend and the treat they're coming in for. We'll get in touch to confirm the details.</p><div className="booking-promise"><CheckCircle2/><span>Every booking is confirmed by our friendly team.</span></div><div className="booking-promise"><Heart/><span>We take extra care to make every pet feel at home.</span></div></div>
        <form className="booking-form" onSubmit={submitBooking}><h3>Book a happy day</h3><p className="form-subtitle">A few details and you're on your way.</p>
          <div className="form-row"><label>Your name<input required name="owner_name" value={form.owner_name} onChange={update} placeholder="Pet parent's name"/></label><label>Pet's name<input required name="pet_name" value={form.pet_name} onChange={update} placeholder="Your furry friend's name"/></label></div>
          <div className="form-row"><label>Pet type<select name="pet_type" value={form.pet_type} onChange={update}><option>Dog</option><option>Cat</option><option>Other</option></select></label><label>Your phone<input required name="phone" type="tel" value={form.phone} onChange={update} placeholder="+234..."/></label></div>
          <div className="form-row"><label className="full">Choose a service<select name="service" value={form.service} onChange={update}>{services.map(s => <option key={s.id}>{s.name}</option>)}</select></label></div>
          <div className="form-row"><label className="full">Preferred date<input required type="date" name="preferred_date" min={new Date().toISOString().split('T')[0]} value={form.preferred_date} onChange={update}/></label></div>
          <label>Anything we should know? <textarea name="notes" value={form.notes} onChange={update} placeholder="Your pet's special needs, favourite things..." rows="3"/></label>
          <button className="button button-primary submit-button" disabled={sending}>{sending ? 'Sending request...' : 'Request a booking'} <ArrowRight size={18}/></button>
          {status && <p className="form-status" role="status">{status}</p>}
          {!supabase && <p className="setup-hint">Online booking will be available once the booking database is connected.</p>}
        </form>
      </section>

      <section className="contact-section" id="contact"><div className="contact-intro"><div className="eyebrow">COME ON OVER</div><h2>Let's make tails<br/><span>wag in Lekki.</span></h2><p>We can't wait to meet your four-legged family.</p></div><div className="contact-details"><div><MapPin/><span><strong>Find our spa</strong><small>22 Admiralty Way, Lekki Phase 1, Lagos</small></span></div><div><Clock3/><span><strong>When we're open</strong><small>Tuesday – Sunday, 9:00 AM – 6:00 PM<br/>Closed Mondays</small></span></div><div><Phone/><span><strong>Give us a ring</strong><small>+234 800 555 0144</small></span></div><div><Mail/><span><strong>Drop us a note</strong><small>care@pawsandplay.example</small></span></div></div></section>
    </main>
    <footer className="footer"><a className="brand footer-brand" href="#home"><span className="brand-mark"><PawPrint size={23}/></span><span>paws<span className="amp">&</span>play<small>PET SPA • LEKKI</small></span></a><p>Made with <Heart size={14} fill="currentColor"/> for pets and the people who love them.</p><span>© {new Date().getFullYear()} Paws & Play Pet Spa</span></footer>
  </>
}

createRoot(document.getElementById('root')).render(<App />)
