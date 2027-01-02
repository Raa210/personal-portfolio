import { Component, Suspense, lazy, type ReactNode, type RefObject, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { PROFILE } from '../data';
import { createLanyardAssets, type LanyardAssets } from '../lib/lanyardTextures';

const Lanyard = lazy(() => import('./Lanyard'));

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

class LanyardErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function PortraitFallback({ photoFailed }: { photoFailed: boolean }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center">
      {/* Stitched textless obsidian strap above static portrait card */}
      <div
        aria-hidden="true"
        className="flex h-12 w-11 justify-between border-x hairline-strong bg-[#121215] px-1.5"
      >
        <div className="h-full w-px border-l border-dashed border-[#f8fafc]/45" />
        <div className="h-full w-px border-l border-dashed border-[#f8fafc]/45" />
      </div>
      <div
        aria-hidden="true"
        className="z-10 -mb-2 h-3 w-12 border hairline-strong bg-[#cbd5e1]"
      />
      <div className="relative w-full max-w-[300px] border hairline-strong bg-[#0c0c0e] p-3">
        <div
          aria-hidden="true"
          className="mx-auto mb-2.5 h-2.5 w-11 rounded-full border hairline bg-[#080808]"
        />
        <div className="relative aspect-[2/3] w-full overflow-hidden border hairline bg-[#0c0c0e]">
          {!photoFailed ? (
            <img
              src={PROFILE.photo}
              alt={PROFILE.name}
              width={1200}
              height={1800}
              fetchPriority="high"
              className="h-full w-full object-contain"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-5 text-center">
              <span className="font-display text-silver-gradient text-6xl leading-none">
                {PROFILE.initials}
              </span>
              <span className="font-mono text-[11px] text-[#94a3b8]">
                Add public/photo.jpg
              </span>
            </div>
          )}
        </div>
        <div className="mt-2.5 flex items-baseline justify-between gap-2 border-b hairline pb-1.5">
          <p className="font-display text-silver-gradient text-base leading-none">
            {PROFILE.name}
          </p>
          <span className="font-mono text-[11px] text-[#94a3b8]">WEB &amp; IOT</span>
        </div>
        <div className="mt-1.5 flex items-center justify-between font-mono text-[11px] text-[#94a3b8]">
          <span>Paramadina</span>
          <span>Bekasi, ID</span>
        </div>
      </div>
    </div>
  );
}

export function HeroVisual({ sectionRef }: { sectionRef?: RefObject<HTMLElement | null> }) {
  const slotRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mobile, setMobile] = useState(
    () => typeof window !== 'undefined' && (window.matchMedia?.('(max-width: 1023px)').matches ?? false)
  );
  const [webglOk, setWebglOk] = useState(false);
  const [photoStatus, setPhotoStatus] = useState<'loading' | 'ok' | 'missing'>('loading');
  const [assets, setAssets] = useState<LanyardAssets | null>(null);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const mobileMq = window.matchMedia?.('(max-width: 1023px)');
    const sync = () => setReducedMotion(mq?.matches ?? false);
    sync();
    const syncMobile = () => setMobile(mobileMq?.matches ?? false);
    syncMobile();
    mq?.addEventListener?.('change', sync);
    mobileMq?.addEventListener?.('change', syncMobile);
    setWebglOk(hasWebGL());
    return () => {
      mq?.removeEventListener?.('change', sync);
      mobileMq?.removeEventListener?.('change', syncMobile);
    };
  }, []);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.onload = () => {
      if (active) setPhotoStatus('ok');
    };
    img.onerror = () => {
      if (active) setPhotoStatus('missing');
    };
    img.src = PROFILE.photo;
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!webglOk || reducedMotion || photoStatus !== 'ok') return undefined;
    let active = true;
    createLanyardAssets(PROFILE.photo).then((generated) => {
      if (active) setAssets(generated);
    });
    return () => {
      active = false;
    };
  }, [webglOk, reducedMotion, photoStatus]);

  const showInteractive = webglOk && !reducedMotion && photoStatus === 'ok' && assets !== null;
  const fallback = <PortraitFallback photoFailed={photoStatus !== 'ok'} />;
  const portalHost = sectionRef?.current;

  if (!showInteractive) {
    return (
      <div ref={slotRef} className="relative h-[440px] w-full sm:h-[480px] lg:h-[490px]">
        {fallback}
      </div>
    );
  }

  const lanyardNode = (
    <LanyardErrorBoundary fallback={fallback}>
      <Suspense fallback={null}>
        <Lanyard
          frontImage={assets.frontImage}
          backImage={assets.backImage}
          strapImage={assets.strapImage}
          imageFit="cover"
          cardColor="#0c0c0e"
          strapColor="#121215"
          metal="silver"
          finish="matte"
          orientation="portrait"
          cornerRadius={0.14}
          size={0.64}
          anchor="center"
          strapLength={0.42}
          strapWidth={0.78}
          breeze={mobile ? 0 : 0.35}
          gravity={1}
          damping={0.55}
          elasticity={0.44}
          interactive
          intro
          slotRef={sectionRef && !mobile ? slotRef : undefined}
        />
      </Suspense>
    </LanyardErrorBoundary>
  );

  return (
    <div ref={slotRef} className="relative h-[440px] w-full sm:h-[480px] lg:h-[490px]">
      <img
        src={PROFILE.photo}
        alt={PROFILE.name}
        width={600}
        height={800}
        fetchPriority="high"
        className="sr-only"
      />
      {portalHost && !mobile
        ? createPortal(
            <div className="pointer-events-none absolute inset-0 z-30">{lanyardNode}</div>,
            portalHost
          )
        : lanyardNode}
      <p className="pointer-events-none absolute inset-x-0 bottom-2 text-center font-mono text-[11px] tracking-[0.06em] text-[#94a3b8]">
        Drag to swing, tap to flip
      </p>
    </div>
  );
}
