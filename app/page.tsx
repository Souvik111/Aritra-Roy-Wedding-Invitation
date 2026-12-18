import { access } from 'node:fs/promises';
import { join } from 'node:path';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight, Lamp, MapPin, Utensils } from 'lucide-react';
import { invitation, type Photo } from '../config/invitation';
import { googleCalendarUrl } from '../lib/calendar';
import { Opening } from '../components/opening';
import { DateExperience } from '../components/scratch';
import { CalendarActions, ShareInvitation } from '../components/actions';
import { Gallery } from '../components/gallery';
import { InvitationMotion } from '../components/motion';
import { PastelSwatches } from '../components/swatches';

const { names, copy, event, media, features } = invitation;

function Divider() {
  return <Image className="floral-divider" src={media.divider} width={270} height={54} alt="" />;
}

function Heading({ text }: { text: readonly string[] }) {
  return <><h2>{text[0]}</h2><p className="bengali-heading" lang="bn">{text[1]}</p></>;
}

function Directions() {
  return <a className="button" href={event.maps} target="_blank" rel="noopener noreferrer"><MapPin size={17}/> Get Directions <span lang="bn">{copy.directionsBn}</span><ArrowUpRight size={15}/></a>;
}

function Corners() {
  return <div className="frame-flowers" aria-hidden="true">
    <Image className="frame-top" src={media.corner} width={440} height={440} alt="" sizes="(max-width: 600px) 36vw, 240px"/>
    <Image className="frame-bottom" src={media.bottom} width={440} height={440} alt="" sizes="(max-width: 600px) 36vw, 240px"/>
  </div>;
}

function BilingualCopy({ words }: { words: { en: string[]; bn: string[] } }) {
  return <div className="bilingual-copy"><div>{words.en.map(line => <p key={line}>{line}</p>)}</div><div lang="bn">{words.bn.map(line => <p key={line}>{line}</p>)}</div></div>;
}

function publicFile(path: string) {
  return access(join(process.cwd(), 'public', path)).then(() => true, () => false);
}

async function availablePhoto(photo: Photo | null) {
  return photo && await publicFile(photo.src) ? photo : null;
}

export default async function Page() {
  const [audioAvailable, heroPhoto, portraits, approvedPhotos] = await Promise.all([
    features.backgroundMusic && publicFile(media.audio),
    availablePhoto(media.couple),
    Promise.all(names.people.map(person => availablePhoto(person.photo))),
    Promise.all(media.gallery.map(availablePhoto)),
  ]);
  const gallery = approvedPhotos.filter(photo => photo !== null);
  const [first, second] = names.people;
  return <>
    <noscript><style>{'.opening,.foil,.foil-label,.scratch-button,.share-action{display:none!important}html:has(.opening.is-closed),html:has(.opening.is-opening){overflow:auto!important}body main{visibility:visible!important}'}</style></noscript>
    <Opening audioAvailable={audioAvailable}/>
    <main id="invitation">
      <section className="hero" aria-labelledby="hero-title">
        <Corners/>
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow"><span/> WITH LOVE &amp; JOY <span/></p>
            <h1 id="hero-title" tabIndex={-1}>{first.first}<em>&amp;</em>{second.first}</h1>
            <p className="hero-tagline">{copy.hero.en}</p>
            <Divider/>
            <p className="occasion">{copy.hero.occasion}</p>
            <p className="bengali-heading" lang="bn">{copy.hero.occasionBn}</p>
            <p className="hero-bn" lang="bn">{copy.hero.bn}</p>
          </div>
          <figure className="hero-portrait">
            <div className="portrait-arch">
              {heroPhoto ? <Image src={heroPhoto.src} alt={heroPhoto.alt} fill sizes="(max-width: 720px) 65vw, 390px" style={{ objectPosition: heroPhoto.position }}/> : <span>{names.monogram}</span>}
            </div>
            <Image className="portrait-branch" src={media.branch} width={155} height={120} alt=""/>
          </figure>
        </div>
        <a href="#our-invitation" className="discover">Discover our celebration <ArrowDown size={17}/></a>
      </section>

      <section className="section invitation-message" id="our-invitation">
        <div className="stationery" data-reveal>
          <Corners/><Divider/>
          <h2>{copy.personalHeading}</h2>
          <BilingualCopy words={copy.invitation}/>
          <p className="signature-intro">With love,</p>
          <p className="signature">{names.display}</p>
        </div>
      </section>

      <DateExperience googleUrl={googleCalendarUrl}/>

      {features.coupleIntroduction && <section className="section couple-section" data-reveal>
        <Heading text={copy.couple}/>
        <div className="couple-grid">
          {names.people.map((person, index) => {
            const photo = portraits[index];
            return <figure key={person.full}>
              <div className="person-portrait">
                <div className="person-initial" aria-hidden="true">
                  {photo && <Image className="person-photo" src={photo.src} alt="" fill sizes="(max-width: 700px) 42vw, 280px" style={{ objectPosition: photo.position }}/>}
                  <span>{person.first[0]}</span>
                  <Image className="person-branch" src={media.branch} width={122} height={95} alt=""/>
                </div>
              </div>
              <figcaption><p>{person.full}</p><span>{person.nick}</span></figcaption>
            </figure>;
          })}
        </div>
        <p className="bengali-heading" lang="bn">{names.bengali}</p>
      </section>}

      <section className="section timeline">
        <Heading text={copy.timeline}/>
        <ol className="timeline-list">
          <li className="timeline-progress" aria-hidden="true"/>
          {event.itinerary.map(item => <li className="timeline-event" key={item.title} data-reveal>
            <div className="timeline-icon" aria-hidden="true">
              {item.icon === 'lantern' ? <Lamp strokeWidth={1.2}/> : item.icon === 'dinner' ? <Utensils strokeWidth={1.2}/> : <Image src={item.icon === 'flowers' ? media.branch : media.rings} alt="" width={64} height={64}/>}
            </div>
            <div><p className="event-time">{item.time}</p><h3>{item.title}</h3><p lang="bn">{item.bn}</p><p>{item.detail}</p></div>
          </li>)}
        </ol>
      </section>

      {features.dressCode && <section className="section dress" data-reveal>
        <Divider/><Heading text={copy.dress}/><p>{copy.dressDetail}</p>
        <PastelSwatches swatches={event.swatches}/>
      </section>}

      {features.gallery && gallery.length > 0 && <section className="section gallery"><Heading text={copy.gallery}/><Gallery photos={gallery}/></section>}

      <section className="section venue" id="venue">
        <div className="stationery" data-reveal>
          <Corners/><div className="venue-pin" aria-hidden="true"><MapPin strokeWidth={1.25}/></div>
          <Heading text={copy.venue}/>
          <p className="venue-name">{event.venue}</p><p>{event.address}</p>
          <div className="venue-date"><time dateTime={event.start}>{event.date}<br/>{event.time}</time><p lang="bn">{event.dateBn}<br/>{event.timeBn}</p></div>
          <p className="venue-detail">{copy.venueDetail}</p><Directions/>
        </div>
      </section>

      <footer className="section closing">
        <Corners/>
        <div className="closing-layout">
          <figure className="closing-portrait">
            <Image src={media.closingPortrait} width={1080} height={1440} sizes="(min-width: 960px) 390px, (max-width: 480px) 76vw, 350px" alt="Aritra and Sudipta beside a glowing Engaged sign"/>
            <Image className="closing-seal" src={media.seal} width={82} height={82} alt="Ari &amp; Rumpi"/>
          </figure>
          <div>
            <Image className="closing-rings" src={media.rings} width={128} height={102} alt=""/>
            <Heading text={copy.closing.heading}/>
            <BilingualCopy words={copy.closing}/>
            <p className="signature-intro">With love and happiness,</p>
            <p className="signature">{names.display}</p>
            <p className="nicknames">{names.people.map(person => person.nick).join(' & ')}</p>
            <div className="closing-actions">
              {features.sharing && <ShareInvitation canonical={invitation.canonical} title={names.display + ' — Engagement Invitation'} description={copy.share}/>}
              {features.calendar && <CalendarActions googleUrl={googleCalendarUrl}/>}
              <Directions/>
            </div>
          </div>
        </div>
      </footer>
    </main>
    <InvitationMotion/>
  </>;
}

