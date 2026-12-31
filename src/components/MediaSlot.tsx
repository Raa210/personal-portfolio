import { useEffect, useRef, useState } from 'react';

interface MediaSlotProps {
  src: string;
  alt: string;
  aspectClass?: string;
  fit?: 'cover' | 'contain';
  label?: string;
  priority?: boolean;
}

export function MediaSlot({
  src,
  alt,
  aspectClass = 'aspect-[16/10]',
  fit = 'cover',
  label,
  priority = false,
}: MediaSlotProps) {
  const [failed, setFailed] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || !window.matchMedia('(hover: none)').matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  const fileName = src.split('/').pop() ?? src;

  return (
    <div
      ref={frameRef}
      data-in-view={inView ? 'true' : undefined}
      className={`media-card relative w-full overflow-hidden border bg-[#0d0d0e] ${aspectClass}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          width={1200}
          height={750}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          onError={() => setFailed(true)}
          className={`media-card-img h-full w-full ${
            fit === 'contain' ? 'object-contain bg-[#09090a]' : 'object-cover'
          }`}
        />
      ) : (
        <div className="flex h-full w-full flex-col justify-between p-4">
          <div className="flex items-center justify-between font-mono text-[11px] text-[#94a3b8]">
            <span>{label ?? 'Image placeholder'}</span>
            <span>Pending</span>
          </div>
          <div>
            <p className="font-display text-xl text-[#cbd5e1]">{alt}</p>
            <p className="mt-1 font-mono text-[11px] text-[#94a3b8]">
              public{src.startsWith('/') ? src : `/${src}`}
            </p>
          </div>
          <div className="flex items-center justify-between border-t hairline pt-2 font-mono text-[11px] text-[#94a3b8]">
            <span>Replace file</span>
            <span>{fileName}</span>
          </div>
        </div>
      )}
    </div>
  );
}
