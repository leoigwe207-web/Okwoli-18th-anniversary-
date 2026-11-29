"use client";

import { useEffect, useRef, useState } from "react";

const memories = [
  { src: "/IMG-20261129-WA0010.jpg", alt: "The couple on their wedding day", caption: "Where forever began", year: "2008" },
  { src: "/IMG-20261129-WA0007.jpg", alt: "The couple together during their journey", caption: "Growing together", year: "The journey" },
  { src: "/IMG-20261129-WA0011.jpg", alt: "The couple enjoying a day together", caption: "The joy of every season", year: "Along the way" },
  { src: "/IMG-20261129-WA0012.jpg", alt: "A photograph together while travelling", caption: "Every journey, side by side", year: "Adventures" },
  { src: "/IMG-20261129-WA0013.jpg", alt: "The couple together by the beach", caption: "Still choosing each other", year: "Today" },
];

function MusicButton() {
  const [playing, setPlaying] = useState(false);
  const ctx = useRef<AudioContext | null>(null);
  const timer = useRef<number | null>(null);
  const step = useRef(0);
  const notes = [261.63, 329.63, 392, 493.88, 392, 329.63, 293.66, 349.23];
  const stop = () => {
    if (timer.current) window.clearInterval(timer.current);
    timer.current = null;
    setPlaying(false);
  };
  const play = async () => {
    const Audio = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Audio) return;
    if (!ctx.current) ctx.current = new Audio();
    await ctx.current.resume();
    const playNote = () => {
      if (!ctx.current) return;
      const now = ctx.current.currentTime;
      const frequencies = [notes[step.current % notes.length], notes[(step.current + 2) % notes.length] / 2];
      frequencies.forEach((frequency, index) => {
        const oscillator = ctx.current!.createOscillator();
        const gain = ctx.current!.createGain();
        oscillator.type = index === 0 ? "sine" : "triangle";
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(index === 0 ? 0.055 : 0.018, now + 0.12);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);
        oscillator.connect(gain); gain.connect(ctx.current!.destination);
        oscillator.start(now); oscillator.stop(now + 1.7);
      });
      step.current++;
    };
    playNote();
    timer.current = window.setInterval(playNote, 1500);
    setPlaying(true);
  };
  useEffect(() => () => { if (timer.current) window.clearInterval(timer.current); void ctx.current?.close(); }, []);
  return <button className="music-toggle" onClick={() => playing ? stop() : void play()} aria-label={playing ? "Pause romantic music" : "Play romantic music"}>
    <span className={playing ? "sound-bars active" : "sound-bars"}><i/><i/><i/><i/></span>
    {playing ? "Pause the music" : "Play our love song"}
  </button>;
}

export default function Home() {
  const [lightbox, setLightbox] = useState<string | null>(null);
  return <main>
    <nav className="nav"><a className="monogram" href="#">E <span>&</span> C</a><span className="nav-label">A CELEBRATION OF LOVE</span><MusicButton /></nav>
    <section className="hero">
      <div className="hero-glow"/>
      <p className="eyebrow">TWENTY NINE · ELEVEN · TWO THOUSAND EIGHT</p>
      <p className="pretitle">Celebrating a beautiful journey</p>
      <h1>18 Years of<br/><em>Love & Forever</em></h1>
      <div className="ornament"><span/><b>✧</b><span/></div>
      <p className="couple">Mr. Okwoli Eugene Okechukwu<br/><i>&</i><br/>Mrs. Ezeudo Chinenye Emmanuella</p>
      <p className="hero-date">29 NOVEMBER 2026</p>
      <a className="discover" href="#story">DISCOVER THEIR STORY <span>↓</span></a>
      <div className="hero-photo"><img src="/file_00000000cc40821090760b1d508319da.png" alt="The Okwoli 18th anniversary invitation"/><span className="photo-note">A promise that became forever</span></div>
    </section>
    <section className="intro section" id="story">
      <p className="eyebrow">A LOVE THAT KEEPS GROWING</p>
      <h2>Some stories are<br/><em>written in the stars.</em></h2>
      <div className="intro-copy">
        <p>On the 29th of November, 2008, two hearts became one, beginning a beautiful journey of love, commitment, and togetherness.</p>
        <p>Today, 18 years later, that love has blossomed into a beautiful family of seven wonderful children and countless precious memories.</p>
      </div>
      <div className="years"><strong>18</strong><span>YEARS OF CHOOSING<br/>EACH OTHER</span><b>♡</b></div>
    </section>
    <section className="gallery section">
      <div className="section-heading"><div><p className="eyebrow">THE ALBUM OF US</p><h2>Moments to <em>treasure.</em></h2></div><p>Every photograph holds a little piece<br/>of a love that has stood the test of time.</p></div>
      <div className="photo-grid">{memories.map((photo, i) => <button className={"memory memory-" + i} key={photo.src} onClick={() => setLightbox(photo.src)}><img src={photo.src} alt={photo.alt}/><span className="memory-caption"><small>{photo.year}</small><b>{photo.caption}</b></span></button>)}</div>
    </section>
    <section className="family">
      <div className="family-inner"><p className="eyebrow">THE GREATEST GIFT</p><div className="family-number">VII</div><h2>One love.<br/><em>A beautiful family.</em></h2><p>Seven wonderful children, countless precious memories, and a home made beautiful by love. Their greatest story is the family they continue to build together.</p><div className="family-rule">✧ &nbsp; A LEGACY OF LOVE &nbsp; ✧</div></div>
    </section>
    <section className="blessing section">
      <p className="eyebrow">A WISH FOR THE YEARS AHEAD</p>
      <h2>May the best chapters<br/>still be <em>unwritten.</em></h2>
      <div className="blessing-copy"><p>Through every season, they have continued to choose each other, building a home filled with love, joy, and blessings.</p><p>May their love grow even stronger, their happiness know no bounds, and their beautiful story continue to inspire generations.</p></div>
      <div className="signature">With love & admiration</div>
    </section>
    <footer className="footer"><div className="footer-mark">E <span>&</span> C</div><p className="eyebrow">29 NOVEMBER 2008 — 29 NOVEMBER 2026</p><h2>Happy 18th<br/><em>Wedding Anniversary</em></h2><p>To a truly amazing couple. 🥂💕</p><div className="footer-line"/><small>MADE WITH LOVE · THE OKWOLI ANNIVERSARY</small></footer>
    {lightbox && <div className="lightbox" onClick={() => setLightbox(null)}><button aria-label="Close image">×</button><img src={lightbox} alt="Anniversary memory"/></div>}
  </main>;
}