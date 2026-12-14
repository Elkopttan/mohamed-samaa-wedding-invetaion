import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { MapPin, CalendarDays, Clock3, Heart, ArrowDown, Sparkles } from 'lucide-react';
import './styles.css';

// Edit these values to personalize the invitation.
const WEDDING_DATE = new Date('2027-01-28T15:00:00');
const WEDDING_TIME = '3:00 PM – 5:00 PM';
const VENUE_NAME = 'BUROJ';
const VENUE_ADDRESS = 'Add venue address here';
const MAP_URL = 'https://maps.app.goo.gl/3D3C8DjZZsSdYJzt7';

const photos = [
  { url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85', alt: 'Romantic wedding flowers' },
  { url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85', alt: 'Wedding celebration' },
  { url: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=85', alt: 'Wedding couple holding hands' },
  { url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=900&q=85', alt: 'Wedding table details' },
];

function useCountdown() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const diff = Math.max(0, WEDDING_DATE.getTime() - now);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    passed: diff === 0,
  };
}

function Ornament() {
  return <div className="ornament" aria-hidden="true"><span>✧</span><i /></div>;
}

function App() {
  const time = useCountdown();
  const dateLabel = new Intl.DateTimeFormat('en-US', {
    month: 'long', day: 'numeric', year: 'numeric'
  }).format(WEDDING_DATE);
  const dayLabel = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(WEDDING_DATE);

  return (
    <main>
      <section className="hero" id="home">
        <div className="hero-image" />
        <div className="hero-shade" />
        <nav className="top-nav"><a href="#home" className="brand">M <span>&</span> S</a><a className="nav-link" href="#details">THE DETAILS</a></nav>
        <div className="hero-content">
          <p className="bismillah" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
          <Ornament />
          <p className="eyebrow">TOGETHER WITH OUR FAMILIES</p>
          <p className="invite-line">You are invited to celebrate the wedding of</p>
          <h1>Mohamed <em>&</em><br className="mobile-break" /> Samaa</h1>
          <p className="arabic-tagline" lang="ar" dir="rtl">مِنَ الْقَلْبِ لِلْقَلْبِ حِكَايَة</p>
          <div className="hero-date"><span>{dateLabel}</span><i /> <span>{dayLabel}</span></div>
          <p className="hero-time"><Clock3 size={15} /> {WEDDING_TIME}</p>
          <a href="#save-date" className="scroll-cue" aria-label="Scroll to invitation details"><ArrowDown size={17} /></a>
        </div>
        <div className="hero-side-note">A NEW CHAPTER BEGINS</div>
      </section>

      <section className="countdown-section section-pad" id="save-date">
        <p className="eyebrow">THE COUNTDOWN BEGINS</p>
        <h2>Save the date<span className="period">.</span></h2>
        <p className="intro-copy">Hand in hand, heart to heart. The day our hearts become one.<br className="desktop-break" /> Join us as we celebrate love, family, and the beginning of forever.</p>
        <Ornament />
        <div className="countdown" aria-label="Countdown to the wedding">
          {[[time.days, 'DAYS'], [time.hours, 'HOURS'], [time.minutes, 'MINUTES'], [time.seconds, 'SECONDS']].map(([value, label]) =>
            <div className="count-item" key={label}><strong>{String(value).padStart(2, '0')}</strong><span>{label}</span></div>
          )}
        </div>
        {time.passed && <p className="countdown-note">Today is the day — let’s celebrate!</p>}
        <div className="date-pill"><CalendarDays size={17} /> THURSDAY, 28 JANUARY 2027</div>
      </section>

      <section className="moments-section section-pad">
        <div className="section-heading">
          <p className="eyebrow">A LITTLE GLIMPSE OF LOVE</p>
          <h2>Our moments<span className="period">.</span></h2>
          <p>Little details, beautiful memories, and a lifetime ahead.</p>
        </div>
        <div className="photo-grid">
          {photos.map((photo, index) => <figure className={`photo photo-${index + 1}`} key={photo.url}>
            <img src={photo.url} alt={photo.alt} loading="lazy" />
            <figcaption><span>0{index + 1}</span><Heart size={15} /></figcaption>
          </figure>)}
        </div>
      </section>

      <section className="details-section section-pad" id="details">
        <div className="details-copy">
          <p className="eyebrow">WE CAN’T WAIT TO SEE YOU</p>
          <h2>The details<span className="period">.</span></h2>
          <p className="details-subtitle">Everything you need to know</p>
          <Ornament />
          <div className="detail-row"><span className="detail-icon"><CalendarDays size={19} /></span><div><small>THE DATE</small><strong>28 January 2027</strong><p>{dayLabel}</p></div></div>
          <div className="detail-row"><span className="detail-icon"><Clock3 size={19} /></span><div><small>THE TIME</small><strong>{WEDDING_TIME}</strong><p>Please arrive a little early</p></div></div>
          <div className="detail-row"><span className="detail-icon"><MapPin size={19} /></span><div><small>THE PLACE</small><strong>{VENUE_NAME}</strong><p>{VENUE_ADDRESS}</p></div></div>
          <a className="map-button" href={MAP_URL} target="_blank" rel="noreferrer"><MapPin size={16} /> OPEN MAPS</a>
        </div>
        <div className="details-image-wrap">
          <img src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1100&q=85" alt="Elegant wedding reception table" loading="lazy" />
          <div className="image-caption"><span>THE BEGINNING OF</span><strong>Our forever</strong></div>
        </div>
      </section>

      <footer className="footer">
        <Ornament />
        <p className="footer-names">Mohamed <em>&</em> Samaa</p>
        <p className="footer-message" lang="ar" dir="rtl">وجودكم يكمّل فرحتنا</p>
        <p className="copyright">MADE WITH LOVE · 28.01.2027</p>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);