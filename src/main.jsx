
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
  Heart,
  Plus,
  MoveUpRight
} from 'lucide-react';
import './styles.css';

const WEDDING_DATE = new Date('2027-01-28T18:00:00');
const WEDDING_TIME = '6:00 PM – 7:30 PM';
const VENUE_NAME = 'Al-Farouq';
const VENUE_ADDRESS = 'El Malakeya Hall';
const MAP_URL = 'https://maps.app.goo.gl/Lpdnh83JuoTEeXrG7';

const photos = [
  {
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=90',
    alt: 'Wedding flowers'
  },
  {
    url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=90',
    alt: 'Wedding celebration'
  },
  {
    url: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=90',
    alt: 'Wedding couple'
  },
  {
    url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=1200&q=90',
    alt: 'Wedding details'
  }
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
    passed: diff === 0
  };
}

function App() {
  const countdown = useCountdown();

  const date = new Intl.DateTimeFormat('en-US', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  }).format(WEDDING_DATE);

  const weekday = new Intl.DateTimeFormat('en-US', {
    weekday: 'long'
  }).format(WEDDING_DATE);

  return (
    <main>

      {/* NAVIGATION */}
      <header className="navigation">
        <a href="#home" className="nav-brand">
          M<span>.</span>S
        </a>

        <nav>
          <a href="#story">THE STORY</a>
          <a href="#schedule">THE DAY</a>
          <a href="#gallery">GALLERY</a>
          <a href="#location">LOCATION</a>
        </nav>

        <a href="#location" className="nav-button">
          FIND THE VENUE <ArrowUpRight size={15} />
        </a>
      </header>

      {/* HERO */}
      <section className="hero" id="home">

        <div className="hero-left">
          <div className="hero-topline">
            <span>THE WEDDING CELEBRATION</span>
            <span>01 / 2027</span>
          </div>

          <div className="hero-main">
            <p className="hero-kicker">
              A NEW CHAPTER. A SHARED FOREVER.
            </p>

            <h1>
              Mohamed
              <span className="hero-and">&</span>
              Samaa
            </h1>

            <div className="hero-description">
              <span className="hero-line" />
              <p>
                Two souls, one beautiful journey.
                <br />
                And a day we will remember forever.
              </p>
            </div>

            <p className="hero-arabic" lang="ar" dir="rtl">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>

            <div className="hero-date">
              <CalendarDays size={17} />
              <span>28 JANUARY 2027</span>
            </div>

            <a href="#story" className="hero-explore">
              DISCOVER THE DAY
              <ArrowDownRight size={19} />
            </a>
          </div>

          <div className="hero-bottomline">
            <span>MOHAMED & SAMAA</span>
            <span>MADE OF LOVE</span>
          </div>
        </div>

        <div className="hero-right">
          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1500&q=90"
            alt="Elegant wedding celebration"
          />

          <div className="hero-image-overlay" />

          <div className="hero-image-caption">
            <span>01 — 28 — 2027</span>
            <p>The beginning<br />of everything.</p>
          </div>

          <div className="hero-image-number">01</div>
        </div>

      </section>

      {/* INTRODUCTION */}
      <section className="story-section" id="story">

        <div className="story-index">
          <span>01</span>
          <span>OUR STORY</span>
        </div>

        <div className="story-content">
          <p className="section-label">A MOMENT THAT BECOMES FOREVER</p>

          <h2>
            It was always
            <br />
            <em>meant to be.</em>
          </h2>

          <div className="story-bottom">
            <p className="story-arabic" lang="ar" dir="rtl">
              وَمِنَ الْحُبِّ بَدَأَتْ أَجْمَلُ حِكَايَة
            </p>

            <p className="story-text">
              Together with our families, we are delighted to invite
              you to share one of the most meaningful days of our lives.
              A celebration of love, happiness and the beginning of
              a beautiful new chapter.
            </p>
          </div>
        </div>

        <div className="story-side-image">
          <img
            src="https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=85"
            alt="A beautiful wedding moment"
            loading="lazy"
          />
          <span>LOVE, IN EVERY DETAIL.</span>
        </div>

      </section>

      {/* WEDDING SCHEDULE */}
      <section className="schedule-section" id="schedule">

        <div className="schedule-heading">
          <div>
            <p className="section-label">MARK YOUR CALENDAR</p>
            <h2>The day <em>itself.</em></h2>
          </div>

          <div className="schedule-date">
            <span>THURSDAY</span>
            <strong>28</strong>
            <span>JANUARY 2027</span>
          </div>
        </div>

        <div className="schedule-list">

          <div className="schedule-item">
            <span className="schedule-number">01</span>
            <div className="schedule-icon">
              <CalendarDays size={21} />
            </div>
            <div className="schedule-info">
              <span>THE DATE</span>
              <h3>Thursday, 28 January</h3>
              <p>A day to celebrate together.</p>
            </div>
            <span className="schedule-time">2027</span>
          </div>

          <div className="schedule-item">
            <span className="schedule-number">02</span>
            <div className="schedule-icon">
              <Clock3 size={21} />
            </div>
            <div className="schedule-info">
              <span>THE TIME</span>
              <h3>{WEDDING_TIME}</h3>
              <p>We look forward to welcoming you.</p>
            </div>
            <span className="schedule-time">6 PM</span>
          </div>

          <div className="schedule-item">
            <span className="schedule-number">03</span>
            <div className="schedule-icon">
              <MapPin size={21} />
            </div>
            <div className="schedule-info">
              <span>THE VENUE</span>
              <h3>{VENUE_NAME}</h3>
              <p>{VENUE_ADDRESS}</p>
            </div>
            <a href={MAP_URL} target="_blank" rel="noreferrer" className="schedule-location">
              DIRECTIONS <ArrowUpRight size={16} />
            </a>
          </div>

        </div>
      </section>

      {/* FULL WIDTH STATEMENT */}
      <section className="statement-section">
        <div className="statement-image" />
        <div className="statement-content">
          <span>THE MOST BEAUTIFUL THING</span>
          <h2>
            Is having
            <br />
            you <em>there.</em>
          </h2>
          <Heart size={24} strokeWidth={1} />
          <p lang="ar" dir="rtl">وجودكم يكمّل فرحتنا</p>
        </div>
      </section>

      {/* GALLERY */}
      <section className="gallery-section" id="gallery">

        <div className="gallery-heading">
          <div>
            <p className="section-label">FRAGMENTS OF BEAUTY</p>
            <h2>Love in <em>frames.</em></h2>
          </div>
          <span>MEMORIES TO LAST A LIFETIME / 2027</span>
        </div>

        <div className="gallery-layout">
          <figure className="gallery-large">
            <img src={photos[0].url} alt={photos[0].alt} loading="lazy" />
            <figcaption>01 / THE DETAILS</figcaption>
          </figure>

          <div className="gallery-right">
            <figure>
              <img src={photos[1].url} alt={photos[1].alt} loading="lazy" />
              <figcaption>02 / THE CELEBRATION</figcaption>
            </figure>

            <figure>
              <img src={photos[2].url} alt={photos[2].alt} loading="lazy" />
              <figcaption>03 / THE MOMENT</figcaption>
            </figure>
          </div>

          <figure className="gallery-bottom">
            <img src={photos[3].url} alt={photos[3].alt} loading="lazy" />
            <figcaption>04 / FOREVER STARTS HERE</figcaption>
          </figure>
        </div>

      </section>

      {/* LOCATION */}
      <section className="location-section" id="location">

        <div className="location-image">
          <img
            src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1300&q=90"
            alt="Elegant wedding venue"
            loading="lazy"
          />
          <span>THE PLACE WHERE IT ALL BEGINS</span>
        </div>

        <div className="location-content">
          <p className="section-label">WE SAVED YOU A PLACE</p>
          <h2>
            See you
            <br />
            <em>there.</em>
          </h2>

          <div className="location-divider" />

          <p className="location-label">OUR WEDDING VENUE</p>
          <h3>{VENUE_NAME}</h3>
          <p className="location-address">{VENUE_ADDRESS}</p>

          <div className="location-date">
            <CalendarDays size={17} />
            <span>28 JANUARY 2027</span>
          </div>

          <a
            href={MAP_URL}
            target="_blank"
            rel="noreferrer"
            className="location-button"
          >
            OPEN GOOGLE MAPS
            <MoveUpRight size={17} />
          </a>
        </div>

      </section>

      {/* COUNTDOWN */}
      <section className="countdown-section">

        <div className="countdown-top">
          <span>THE WAIT IS ALMOST OVER</span>
          <span>28 / 01 / 2027</span>
        </div>

        <div className="countdown-title">
          <p className="section-label">A DATE WITH FOREVER</p>
          <h2>Until we say <em>I do.</em></h2>
        </div>

        <div className="countdown-numbers">
          {[
            [countdown.days, 'DAYS'],
            [countdown.hours, 'HOURS'],
            [countdown.minutes, 'MINUTES'],
            [countdown.seconds, 'SECONDS']
          ].map(([value, label]) => (
            <div className="countdown-unit" key={label}>
              <strong>{String(value).padStart(2, '0')}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>

        {countdown.passed && (
          <p className="countdown-passed">
            Today is the day. Let the celebration begin!
          </p>
        )}

        <div className="countdown-bottom">
          <Heart size={17} />
          <span>MOHAMED & SAMAA · FOREVER BEGINS HERE</span>
        </div>

      </section>

      {/* FINAL */}
      <footer className="final-section">

        <div className="final-top">
          <span>ONE DAY. TWO HEARTS. FOREVER.</span>
          <span>28.01.2027</span>
        </div>

        <div className="final-content">
          <p className="final-kicker">WITH LOVE AND GRATITUDE</p>

          <h2>
            Mohamed
            <span>&</span>
            Samaa
          </h2>

          <p className="final-arabic" lang="ar" dir="rtl">
            اللَّهُمَّ بَارِكْ لَنَا وَاجْمَعْ بَيْنَنَا فِي خَيْر
          </p>

          <div className="final-rule" />

          <p className="final-message">
            YOUR PRESENCE IS OUR GREATEST GIFT.
          </p>
        </div>

        <div className="final-bottom">
          <span>MADE WITH LOVE</span>
          <a href="#home">
            BACK TO THE TOP <ArrowUpRight size={15} />
          </a>
          <span>MOHAMED & SAMAA © 2027</span>
        </div>

      </footer>

    </main>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
