'use client';

import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { Fingerprint, Sparkles } from 'lucide-react';
import { invitation } from '../config/invitation';
import { CalendarActions } from './actions';

type Point = { x: number; y: number };
type Stroke = [Point, Point];
const sessionKey = 'engagement-date-revealed';

function erase(context: CanvasRenderingContext2D, width: number, height: number, [from, to]: Stroke) {
  const brush = Math.max(20, Math.min(width, height) * 0.17);
  context.globalCompositeOperation = 'destination-out';
  context.lineWidth = brush;
  context.lineCap = 'round';
  context.beginPath();
  context.moveTo(from.x * width, from.y * height);
  context.lineTo(to.x * width + 0.01, to.y * height);
  context.stroke();
}

function paint(context: CanvasRenderingContext2D, width: number, height: number) {
  context.globalCompositeOperation = 'source-over';
  const foil = context.createLinearGradient(0, 0, width, height);
  for (const [position, color] of [[0, '#a98550'], [0.22, '#e8d5a3'], [0.43, '#c4a274'], [0.57, '#f7e7bf'], [0.8, '#d1b685'], [1, '#b59462']] as const) {
    foil.addColorStop(position, color);
  }
  context.fillStyle = foil;
  context.fillRect(0, 0, width, height);
  for (let i = 0; i < 1600; i++) {
    context.fillStyle = i % 2 ? '#694a3818' : '#fff8dc45';
    context.fillRect(((i * 127.618) % 313) / 313 * width, ((i * 43.711) % 181) / 181 * height, 1.5, 1);
  }
}

function Countdown() {
  const [now, setNow] = useState<number | null>(null);
  const target = Date.parse(invitation.event.start);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    function tick() {
      const time = Date.now();
      setNow(time);
      if (time < target) timer = setTimeout(tick, 1000 - time % 1000);
    }
    timer = setTimeout(tick, 0);
    return () => clearTimeout(timer);
  }, [target]);

  const seconds = now === null ? null : Math.max(0, Math.ceil((target - now) / 1000));
  const parts = seconds === null ? null : [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
  return <section className="countdown section" aria-labelledby="countdown-heading">
    <p className="eyebrow">Until we celebrate</p>
    <h2 id="countdown-heading">{invitation.copy.countdown[0]}</h2>
    <p className="bengali-heading" lang="bn">{invitation.copy.countdown[1]}</p>
    {seconds === 0 ? <p className="countdown-message">Our special day is here!</p> : <dl className="countdown-grid">
      {['Days', 'Hours', 'Minutes', 'Seconds'].map((label, i) => <div key={label}><dt>{label}</dt><dd>{parts ? String(parts[i]).padStart(2, '0') : '–'}</dd></div>)}
    </dl>}
  </section>;
}

export function DateExperience({ googleUrl }: { googleUrl: string | null }) {
  const { event, copy, features, names } = invitation;
  const [revealed, setRevealed] = useState(!features.scratchDateReveal);
  const [celebrate, setCelebrate] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const icon = useRef<HTMLDivElement>(null);
  const strokes = useRef<Stroke[]>([]);
  const pointer = useRef<{ id: number; point: Point } | null>(null);
  const sample = useRef<HTMLCanvasElement | null>(null);
  const checked = useRef(0);

  const reveal = useCallback(() => {
    pointer.current = null;
    setCelebrate(true);
    setRevealed(true);
    try { sessionStorage.setItem(sessionKey, 'yes'); } catch {}
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(sessionKey) === 'yes') {
        const frame = requestAnimationFrame(() => setRevealed(true));
        return () => cancelAnimationFrame(frame);
      }
    } catch {}
  }, []);

  useEffect(() => {
    const element = canvas.current;
    if (!element || revealed) return;
    function resize() {
      if (!element) return;
      const { width, height } = element.getBoundingClientRect();
      if (!width || !height) return;
      const scale = Math.min(window.devicePixelRatio || 1, 3);
      element.width = Math.round(width * scale);
      element.height = Math.round(height * scale);
      const context = element.getContext('2d');
      if (!context) return;
      context.setTransform(element.width / width, 0, 0, element.height / height, 0, 0);
      paint(context, width, height);
      for (const stroke of strokes.current) erase(context, width, height, stroke);
      element.dataset.ready = 'true';
    }
    resize();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', resize);
      return () => window.removeEventListener('resize', resize);
    }
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    return () => observer.disconnect();
  }, [revealed]);

  function check(element: HTMLCanvasElement, force = false) {
    const now = performance.now();
    if (!force && now - checked.current < 140) return;
    checked.current = now;
    if (!sample.current) {
      sample.current = document.createElement('canvas');
      sample.current.width = 48;
      sample.current.height = 36;
    }
    const mask = sample.current;
    const context = mask.getContext('2d', { willReadFrequently: true });
    if (!context) return;
    context.clearRect(0, 0, mask.width, mask.height);
    context.drawImage(element, 0, 0, mask.width, mask.height);
    const pixels = context.getImageData(0, 0, mask.width, mask.height).data;
    let clear = 0;
    for (let i = 3; i < pixels.length; i += 4) if (pixels[i] < 80) clear++;
    if (clear / (mask.width * mask.height) >= 0.55) reveal();
  }

  function scratch(event: PointerEvent<HTMLCanvasElement>, begin = false) {
    const element = event.currentTarget;
    if (revealed || element.dataset.ready !== 'true') return;
    if (begin ? pointer.current || event.button !== 0 : pointer.current?.id !== event.pointerId) return;
    const bounds = element.getBoundingClientRect();
    const point = { x: (event.clientX - bounds.left) / bounds.width, y: (event.clientY - bounds.top) / bounds.height };
    const stroke: Stroke = [pointer.current?.point ?? point, point];
    if (begin) {
      element.setPointerCapture(event.pointerId);
      if (icon.current) icon.current.dataset.used = 'true';
    }
    pointer.current = { id: event.pointerId, point };
    strokes.current.push(stroke);
    const context = element.getContext('2d');
    if (context) erase(context, bounds.width, bounds.height, stroke);
    check(element, begin);
  }

  function finish(event: PointerEvent<HTMLCanvasElement>) {
    if (pointer.current?.id !== event.pointerId) return;
    pointer.current = null;
    check(event.currentTarget, true);
  }

  return <>
    <section className="section date-section" id="the-date" aria-labelledby="date-heading">
      <h2 id="date-heading">{copy.scratch[0]}</h2>
      <p className="bengali-heading" lang="bn">{copy.scratch[1]}</p>
      {features.scratchDateReveal && <p className="scratch-instructions">{copy.revealHint[0]}<br/>{copy.revealHint[1]}</p>}
      <div className={'date-card ' + (revealed ? 'date-revealed' : '')}>
        <span className="date-monogram" aria-hidden="true">{names.monogram}</span>
        <div className="scratch-surface">
          <div className="date-details">
            <time dateTime={event.start} aria-label={event.date + ', ' + event.time + ' India Standard Time'}>
              <span>{event.dateParts[0]}</span><strong>{event.dateParts[1]}</strong><span>{event.dateParts[2]}</span><span>{event.dateParts[3]}</span><small>{event.time}</small>
            </time>
            <p lang="bn">{event.dateBn}<br/>{event.timeBn}</p>
          </div>
          {features.scratchDateReveal && <>
            <canvas ref={canvas} className="foil" aria-hidden="true" onPointerDown={event => scratch(event, true)} onPointerMove={event => scratch(event)} onPointerUp={finish} onPointerCancel={finish} onLostPointerCapture={finish} />
            <div className="foil-label" ref={icon} aria-hidden="true"><Fingerprint size={34}/><span>Scratch here</span></div>
          </>}
          {celebrate && <div aria-hidden="true" className="reveal-particles">{Array.from({ length: 7 }, (_, i) => <i key={i} style={{ '--particle': i } as React.CSSProperties} />)}</div>}
        </div>
      </div>
      {features.scratchDateReveal && <div className="scratch-feedback">
        {!revealed ? <button type="button" className="button scratch-button" onClick={reveal}><Sparkles size={16}/> Reveal Date</button> :
          <p role="status">{copy.revealed[0]}<br/><span lang="bn">{copy.revealed[1]}</span></p>}
      </div>}
      {revealed && features.calendar && <CalendarActions googleUrl={googleUrl}/>}
    </section>
    {revealed && features.countdown && <Countdown/>}
  </>;
}

