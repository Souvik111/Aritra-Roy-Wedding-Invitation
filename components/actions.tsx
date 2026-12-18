'use client';

import { useState } from 'react';
import { CalendarDays, Copy, Share2 } from 'lucide-react';

export function CalendarActions({ googleUrl }: { googleUrl: string | null }) {
  return <details className="action-menu">
    <summary className="button"><CalendarDays size={17}/> Add to Calendar</summary>
    <div className="action-options">
      {googleUrl && <a href={googleUrl} target="_blank" rel="noopener noreferrer">Google Calendar</a>}
      <a href="/calendar" download>Download calendar file</a>
      <small>Apple Calendar, Outlook, Google Calendar import and other calendar apps</small>
    </div>
  </details>;
}

export function ShareInvitation({ canonical, title, description }: { canonical?: string; title: string; description: string }) {
  const [status, setStatus] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [localUrl, setLocalUrl] = useState('');
  const url = canonical || localUrl;
  const currentUrl = () => canonical || window.location.origin + window.location.pathname;

  async function share() {
    const link = currentUrl();
    setLocalUrl(link);
    setStatus('');
    if (navigator.share) {
      try {
        await navigator.share({ title, text: description, url: link });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }
    setExpanded(value => !value);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(currentUrl());
      setStatus('Invitation link copied.');
    } catch {
      setStatus('Select and copy the invitation link below.');
    }
  }

  return <div className="share-action">
    <button type="button" className="button primary" onClick={() => void share()} aria-expanded={expanded}><Share2 size={17}/> Share Invitation</button>
    {expanded && <div className="action-options">
      <a href={'https://wa.me/?text=' + encodeURIComponent(description + ' ' + url)} target="_blank" rel="noopener noreferrer">Share on WhatsApp</a>
      <button type="button" onClick={() => void copy()}><Copy size={15}/> Copy invitation link</button>
      {status.startsWith('Select') && <input aria-label="Invitation link" readOnly value={url} onFocus={event => event.currentTarget.select()}/>}
    </div>}
    <span className="share-status" role="status">{status}</span>
  </div>;
}

