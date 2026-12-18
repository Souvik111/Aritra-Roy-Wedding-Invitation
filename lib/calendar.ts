import { invitation } from '../config/invitation';

const { event, names } = invitation;
export const calendarTitle = names.display + ' — ' + event.title;
const location = event.venue + ', ' + event.address;
const description = [
  'Join ' + names.people.map(person => person.first).join(' and ') + ' for their engagement celebration.',
  ...event.itinerary.filter(item => item.title !== 'Celebration Begins').map(item => item.title + ': ' + item.time + '.'),
  event.maps,
].join('\n');

const utc = (date: string) => new Date(date).toISOString().replace(/[-:]|\.\d{3}/g, '');
const escapeText = (value: string) => value.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/[,;]/g, '\\$&');
const end = event.end && Date.parse(event.end) > Date.parse(event.start) ? utc(event.end) : null;

function fold(line: string) {
  const encoder = new TextEncoder();
  let size = 0;
  let result = '';
  for (const char of line) {
    const bytes = encoder.encode(char).length;
    if (size + bytes > 75) {
      result += '\r\n ';
      size = 1;
    }
    result += char;
    size += bytes;
  }
  return result;
}

export function calendarFile() {
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Aritra and Sudipta//Engagement Invitation//EN',
    'CALSCALE:GREGORIAN', 'BEGIN:VEVENT', 'UID:engagement-' + utc(event.start) + '@' + (invitation.canonical ? new URL(invitation.canonical).hostname : 'aritra-sudipta.local'),
    'DTSTAMP:' + utc(new Date().toISOString()), 'DTSTART:' + utc(event.start),
    ...(end ? ['DTEND:' + end] : []),
    'SUMMARY:' + escapeText(calendarTitle), 'LOCATION:' + escapeText(location),
    'DESCRIPTION:' + escapeText(description), 'END:VEVENT', 'END:VCALENDAR',
  ].map(fold).join('\r\n') + '\r\n';
}

export const googleCalendarUrl = end ? 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
  action: 'TEMPLATE', text: calendarTitle, dates: utc(event.start) + '/' + end, ctz: event.timezone,
  details: description, location,
}) : null;

