'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Music2, Volume2, VolumeX } from 'lucide-react';
import { invitation } from '../config/invitation';

type Playback = 'paused' | 'playing' | 'loading' | 'unavailable';

export function Opening({ audioAvailable }: { audioAvailable: boolean }) {
  const [gate, setGate] = useState<'closed' | 'opening' | 'open'>(invitation.features.envelopeOpening ? 'closed' : 'open');
  const [preference, setPreference] = useState(audioAvailable);
  const [playback, setPlayback] = useState<Playback>(audioAvailable ? 'paused' : 'unavailable');
  const audio = useRef<HTMLAudioElement>(null);
  const animation = useRef(0);
  const openingTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const intent = useRef(false);
  const opened = useRef(false);
  const { names, copy, media } = invitation;

  useEffect(() => {
    const main = document.querySelector('main');
    if (main && invitation.features.envelopeOpening) main.inert = true;
    let restoreFrame = 0;
    try {
      const saved = audioAvailable && sessionStorage.getItem('engagement-music') !== 'off';
      restoreFrame = requestAnimationFrame(() => setPreference(saved));
    } catch {}
    return () => {
      if (main) main.inert = false;
      cancelAnimationFrame(restoreFrame);
      cancelAnimationFrame(animation.current);
      clearTimeout(openingTimer.current);
    };
  }, [audioAvailable]);

  function save(enabled: boolean) {
    setPreference(enabled);
    try { sessionStorage.setItem('engagement-music', enabled ? 'on' : 'off'); } catch {}
  }

  function fade(element: HTMLAudioElement, target: number, duration: number, done?: () => void) {
    cancelAnimationFrame(animation.current);
    const start = performance.now();
    const from = element.volume;
    function frame(now: number) {
      const progress = Math.min(1, (now - start) / duration);
      try { element.volume = from + (target - from) * progress; } catch {}
      if (progress < 1) animation.current = requestAnimationFrame(frame);
      else done?.();
    }
    animation.current = requestAnimationFrame(frame);
  }

  async function play() {
    const element = audio.current;
    if (!element || playback === 'unavailable') return;
    intent.current = true;
    cancelAnimationFrame(animation.current);
    if (element.paused) {
      try { element.volume = 0; } catch {}
    }
    setPlayback('loading');
    try {
      await element.play();
      if (!intent.current) return;
      setPlayback('playing');
      fade(element, 0.3, 850);
    } catch {
      if (intent.current) setPlayback(element.error ? 'unavailable' : 'paused');
    }
  }

  function pause() {
    const element = audio.current;
    intent.current = false;
    setPlayback('paused');
    if (element) fade(element, 0, 300, () => element.pause());
  }

  function open() {
    if (opened.current) return;
    opened.current = true;
    if (preference) void play();
    setGate('opening');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    openingTimer.current = setTimeout(() => {
      const main = document.querySelector('main');
      if (main) main.inert = false;
      setGate('open');
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
        document.getElementById('hero-title')?.focus({ preventScroll: true });
      });
    }, reduced ? 180 : 1750);
  }

  return <>
    {audioAvailable && <audio ref={audio} src={media.audio} preload="none" loop onError={() => setPlayback('unavailable')} />}
    {gate !== 'open' && <section className={'opening is-' + gate} aria-label="Open your engagement invitation">
      <div className="opening-lines" aria-hidden="true" />
      <Image className="gate-flower gate-top" src={media.corner} width={420} height={420} sizes="(max-width: 600px) 52vw, 30vw" alt="" />
      <Image className="gate-flower gate-bottom" src={media.bottom} width={420} height={420} sizes="(max-width: 600px) 52vw, 30vw" alt="" />
      <div className="opening-petals" aria-hidden="true"><i/><i/><i/></div>
      <div className="opening-inner">
        <div className="opening-heading">
          <p className="eyebrow"><span/> WITH LOVE &amp; JOY <span/></p>
          <h1>{names.display}</h1>
          <p lang="bn">{names.bengali}</p>
        </div>
        <button type="button" className="envelope" onClick={open} disabled={gate === 'opening'} aria-label="Open the envelope">
          <Image className="envelope-closed" src={media.envelope} fill sizes="(max-width: 600px) 86vw, 500px" alt="" priority />
          <span className="envelope-paper" aria-hidden="true"><span>{names.monogram}</span><small>ENGAGEMENT INVITATION</small></span>
          <Image className="envelope-pocket" src={media.pocket} fill sizes="(max-width: 600px) 86vw, 500px" alt="" />
          <Image className="envelope-flap" src={media.flap} fill sizes="(max-width: 600px) 86vw, 500px" alt="" />
          {gate === 'opening' && <Image className="envelope-seal" src={media.seal} width={88} height={88} alt=""/>}
        </button>
        <div className="opening-copy">
          <p>{copy.opening.en}</p><p lang="bn">{copy.opening.bn}</p>
        </div>
        <button className="button primary" type="button" disabled={gate === 'opening'} onClick={open}>Open Invitation <ArrowUpRight size={16}/></button>
        <div className="opening-options">
          <span>Tap to open your invitation</span>
          {invitation.features.backgroundMusic && <button type="button" disabled={!audioAvailable} aria-pressed={preference} onClick={() => save(!preference)}>
            <Music2 size={13}/> {audioAvailable ? 'Play music: ' + (preference ? 'On' : 'Off') : 'Music unavailable'}
          </button>}
        </div>
      </div>
    </section>}
    {gate === 'open' && audioAvailable && <button type="button" className={'music-control ' + playback} disabled={playback === 'unavailable'}
      aria-label={{ paused: 'Play background music', playing: 'Pause background music', loading: 'Cancel music playback', unavailable: 'Background music unavailable' }[playback]}
      aria-pressed={playback === 'playing'} onClick={() => {
        const enable = playback === 'paused';
        save(enable);
        if (enable) void play();
        else pause();
      }}>
      {playback === 'playing' ? <Volume2 size={21}/> : playback === 'paused' || playback === 'unavailable' ? <VolumeX size={20}/> : <Music2 size={20}/>}
      {playback === 'playing' && <span className="music-wave" aria-hidden="true"><i/><i/><i/></span>}
    </button>}
  </>;
}

