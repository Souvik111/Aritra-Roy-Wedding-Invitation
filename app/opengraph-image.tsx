import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { invitation } from '../config/invitation';

export const alt = invitation.names.display + ' engagement invitation';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

async function asset(path: string | undefined) {
  if (!path?.startsWith('/')) return undefined;
  const bytes = await readFile(join(process.cwd(), 'public', path)).catch(() => null);
  if (!bytes) return undefined;
  const png = await sharp(bytes).png().toBuffer().catch(() => null);
  return png ? 'data:image/png;base64,' + png.toString('base64') : undefined;
}

export default async function Preview() {
  const [couple, floral, seal] = await Promise.all([asset(invitation.media.couple?.src), asset(invitation.media.corner), asset(invitation.media.seal)]);
  /* eslint-disable @next/next/no-img-element -- ImageResponse renders native image tags. */
  return new ImageResponse(<div style={{display:'flex', justifyContent:'center', alignItems:'center', width:'100%', height:'100%', background:'#faf5ee', color:'#59443c', padding:34}}>
    <div style={{display:'flex', width:'100%', height:'100%', border:'2px solid #b59a70', position:'relative', alignItems:'center', justifyContent:'space-around', padding:36}}>
      {floral && <img src={floral} alt="" width={240} height={210} style={{position:'absolute', left:-32, top:-32, objectFit:'contain', objectPosition:'left top'}} />}
      <div style={{display:'flex', flexDirection:'column', alignItems:'center', gap:20}}>
        {seal && <img src={seal} alt="" width={90} height={90} style={{objectFit:'contain'}} />}
        <span style={{fontSize:25, letterSpacing:5}}>ENGAGEMENT INVITATION</span>
        <span style={{fontSize:64}}>{invitation.names.display}</span>
      </div>
      {couple && <img src={couple} alt="" width={340} height={486} style={{objectFit:'contain'}} />}
    </div>
  </div>, size);
}
