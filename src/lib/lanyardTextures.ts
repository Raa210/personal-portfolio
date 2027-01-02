import { PROFILE } from '../data';

export interface LanyardAssets {
  frontImage: string;
  backImage: string;
  strapImage: string;
}

const DESKTOP_CARD_W = 1024;
const DESKTOP_CARD_H = 1440;
const MOBILE_SCALE = 0.5;
const LOGO_URL = '/lanyard-logo.jpg';

function isMobileViewport(): boolean {
  return typeof window !== 'undefined' && window.matchMedia?.('(max-width: 1023px)').matches;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function buildMinimalFront(photo: HTMLImageElement | null, scaleFactor: number): string {
  const canvas = document.createElement('canvas');
  const cardW = Math.round(DESKTOP_CARD_W * scaleFactor);
  const cardH = Math.round(DESKTOP_CARD_H * scaleFactor);
  canvas.width = cardW;
  canvas.height = cardH;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  ctx.scale(scaleFactor, scaleFactor);

  // Obsidian laminated ID card body
  const bg = ctx.createLinearGradient(0, 0, 0, DESKTOP_CARD_H);
  bg.addColorStop(0, '#141417');
  bg.addColorStop(1, '#0b0b0d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, DESKTOP_CARD_W, DESKTOP_CARD_H);

  // Outer silver-hairline pass border
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.2)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(22, 22, DESKTOP_CARD_W - 44, DESKTOP_CARD_H - 44, 42);
  ctx.stroke();

  // Photo box sized to match 2:3 portrait aspect (744x1116) so zero subject cropping occurs
  // Top slot clearance sits above y=126; compact footer breathes cleanly inside bottom border
  const fw = 744;
  const fh = 1116;
  const fx = Math.round((DESKTOP_CARD_W - fw) / 2);
  const fy = 142;

  if (photo) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(fx, fy, fw, fh, 18);
    ctx.clip();

    const scale = Math.min(fw / photo.width, fh / photo.height);
    const dw = photo.width * scale;
    const dh = photo.height * scale;
    const dx = fx + (fw - dw) / 2;
    const dy = fy + (fh - dh) / 2;
    ctx.drawImage(photo, dx, dy, dw, dh);
    ctx.restore();

    ctx.strokeStyle = 'rgba(226, 232, 240, 0.22)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(fx, fy, fw, fh, 18);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#121215';
    ctx.beginPath();
    ctx.roundRect(fx, fy, fw, fh, 18);
    ctx.fill();
    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'italic 400 180px "DM Serif Display", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(PROFILE.initials, DESKTOP_CARD_W / 2, fy + fh / 2);
  }

  // Minimal caption footer beneath the uncropped portrait
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'italic 400 44px "DM Serif Display", Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(PROFILE.name, fx, 1320);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 20px "Geist Mono", ui-monospace, monospace';
  ctx.textAlign = 'right';
  ctx.fillText('WEB & IOT', fx + fw, 1318);

  ctx.strokeStyle = 'rgba(226, 232, 240, 0.14)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(fx, 1340);
  ctx.lineTo(fx + fw, 1340);
  ctx.stroke();

  ctx.fillStyle = '#94a3b8';
  ctx.font = '400 18px "Geist Mono", ui-monospace, monospace';
  ctx.textAlign = 'left';
  ctx.fillText('UNIVERSITAS PARAMADINA', fx, 1372);
  ctx.textAlign = 'right';
  ctx.fillText('BEKASI, ID', fx + fw, 1372);

  return canvas.toDataURL('image/png');
}

function buildLogoBack(logo: HTMLImageElement | null, scaleFactor: number): string {
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(DESKTOP_CARD_W * scaleFactor);
  canvas.height = Math.round(DESKTOP_CARD_H * scaleFactor);
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  ctx.scale(scaleFactor, scaleFactor);

  // Pure black ground matching logo edge seamlessly
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, DESKTOP_CARD_W, DESKTOP_CARD_H);

  if (logo) {
    const size = 760;
    const dx = Math.round((DESKTOP_CARD_W - size) / 2);
    const dy = Math.round((DESKTOP_CARD_H - size) / 2 + 24);
    ctx.drawImage(logo, dx, dy, size, size);
  }

  return canvas.toDataURL('image/png');
}

function buildStitchedStrap(scaleFactor: number): string {
  // Custom stitched woven obsidian strap, zero lettering
  const w = 1024;
  const h = 220;
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(w * scaleFactor);
  canvas.height = Math.round(h * scaleFactor);
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  ctx.scale(scaleFactor, scaleFactor);

  ctx.fillStyle = '#121215';
  ctx.fillRect(0, 0, w, h);

  // Ribbed woven nylon lines
  ctx.fillStyle = 'rgba(248, 250, 252, 0.032)';
  for (let x = 0; x < w; x += 8) {
    ctx.fillRect(x, 0, 2, h);
  }

  // Twin woven silver edge bands
  ctx.fillStyle = 'rgba(203, 213, 225, 0.28)';
  ctx.fillRect(0, 14, w, 5);
  ctx.fillRect(0, h - 19, w, 5);

  // Twin dashed stitches running along both edges
  ctx.fillStyle = 'rgba(248, 250, 252, 0.48)';
  for (let x = 0; x < w; x += 36) {
    ctx.fillRect(x, 30, 16, 3.5);
    ctx.fillRect(x + 12, h - 33.5, 16, 3.5);
  }

  // Subtle center spine stitch
  ctx.fillStyle = 'rgba(148, 163, 184, 0.16)';
  ctx.fillRect(0, 48, w, 2);
  ctx.fillRect(0, h - 50, w, 2);

  return canvas.toDataURL('image/png');
}

export async function createLanyardAssets(photoUrl: string = PROFILE.photo): Promise<LanyardAssets> {
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Continue with fallback fonts if font API rejects
    }
  }
  const [photo, logo] = await Promise.all([loadImage(photoUrl), loadImage(LOGO_URL)]);
  const scaleFactor = isMobileViewport() ? MOBILE_SCALE : 1;
  return {
    frontImage: buildMinimalFront(photo, scaleFactor),
    backImage: buildLogoBack(logo, scaleFactor),
    strapImage: buildStitchedStrap(scaleFactor),
  };
}
