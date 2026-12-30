import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { NAV_ITEMS } from '../data';

export function DockNavbar({ activeId }: { activeId: string }) {
  const containerRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());
  const [indicator, setIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const measure = useCallback(() => {
    const container = containerRef.current;
    const activeEl = itemRefs.current.get(activeId);
    if (!container || !activeEl) return;
    const cRect = container.getBoundingClientRect();
    const aRect = activeEl.getBoundingClientRect();
    setIndicator({
      left: aRect.left - cRect.left,
      width: aRect.width,
      ready: true,
    });
  }, [activeId]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [measure]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-3 sm:top-5">
      {/* Enhanced glassmorphism dock (antislop R-10: sole blurred surface on the page) */}
      <nav
        aria-label="Primary"
        className="pointer-events-auto max-w-full overflow-x-auto rounded-full border border-[#f8fafc]/18 bg-[#121216]/45 px-1.5 py-1.5 backdrop-blur-xl backdrop-saturate-150 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{
          backgroundImage:
            'linear-gradient(180deg, rgba(248, 250, 252, 0.08) 0%, rgba(16, 16, 20, 0.35) 100%)',
        }}
      >
        <ul ref={containerRef} className="relative flex items-center gap-0.5 whitespace-nowrap">
          <li
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 rounded-full transition-[transform,width,opacity] duration-300 ease-out"
            style={{
              backgroundImage: 'linear-gradient(135deg, #f8fafc 0%, #cbd5e1 55%, #94a3b8 100%)',
              transform: `translateX(${indicator.left}px)`,
              width: indicator.width,
              opacity: indicator.ready ? 1 : 0,
            }}
          />
          {NAV_ITEMS.map((item) => {
            const isActive = item.id === activeId;
            return (
              <li key={item.id} className="relative z-10 shrink-0">
                <a
                  ref={(el) => {
                    if (el) itemRefs.current.set(item.id, el);
                    else itemRefs.current.delete(item.id);
                  }}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`inline-flex min-h-[44px] items-center rounded-full px-3 text-[12px] font-medium transition-colors duration-200 sm:px-4 sm:text-[13px] ${
                    isActive ? 'text-[#080808]' : 'text-[#e2e8f0]/80 hover:text-[#f8fafc]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
