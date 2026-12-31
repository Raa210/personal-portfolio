import { useEffect, useMemo, useState } from 'react';
import { PROFILE } from '../data';

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionResponse {
  total?: Record<string, number>;
  contributions?: ContributionDay[];
}

// Monochrome Obsidian ramp: strictly neutral greys to silver/white
const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'rgba(226, 232, 240, 0.05)',
  1: 'rgba(226, 232, 240, 0.24)',
  2: 'rgba(226, 232, 240, 0.48)',
  3: 'rgba(226, 232, 240, 0.74)',
  4: '#f8fafc',
};

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatDate(dateStr: string): string {
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3) return dateStr;
  const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  return `${MONTH_NAMES[dt.getUTCMonth()]} ${dt.getUTCDate()}, ${dt.getUTCFullYear()}`;
}

export function GitHubActivity() {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [days, setDays] = useState<ContributionDay[]>([]);
  const [total, setTotal] = useState<number>(0);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://github-contributions-api.jogruber.de/v4/${PROFILE.githubUsername}?y=last`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<ContributionResponse>;
      })
      .then((data) => {
        if (!Array.isArray(data.contributions)) throw new Error('Invalid payload');
        setDays(data.contributions);
        setTotal(
          typeof data.total?.lastYear === 'number'
            ? data.total.lastYear
            : data.contributions.reduce((sum, d) => sum + d.count, 0)
        );
        setStatus('ready');
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus('error');
      });
    return () => controller.abort();
  }, []);

  // Pack contributions into Sunday-first columns so month labels align accurately
  const { weeks, monthLabels } = useMemo(() => {
    if (days.length === 0) return { weeks: [] as Array<Array<ContributionDay | null>>, monthLabels: [] as Array<{ index: number; label: string }> };

    const first = days[0].date.split('-').map(Number);
    const startPad = new Date(Date.UTC(first[0], first[1] - 1, first[2])).getUTCDay();
    const padded: Array<ContributionDay | null> = [
      ...Array<null>(startPad).fill(null),
      ...days,
    ];

    const cols: Array<Array<ContributionDay | null>> = [];
    for (let i = 0; i < padded.length; i += 7) {
      cols.push(padded.slice(i, i + 7));
    }

    const labels: Array<{ index: number; label: string }> = [];
    let lastMonth = -1;
    cols.forEach((col, index) => {
      const sample = col.find((d): d is ContributionDay => d !== null);
      if (!sample) return;
      const month = Number(sample.date.split('-')[1]) - 1;
      if (month !== lastMonth) {
        // Skip cramped label on very first partial column
        if (index > 0 || col.filter(Boolean).length >= 4) {
          labels.push({ index, label: MONTH_NAMES[month] });
        }
        lastMonth = month;
      }
    });

    return { weeks: cols, monthLabels: labels };
  }, [days]);

  return (
    <section
      aria-labelledby="github-activity-title"
      className="border-t hairline py-14 sm:py-16"
    >
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] tracking-[0.12em] text-[#94a3b8] uppercase">
            GitHub Activity
          </p>
          <h2
            id="github-activity-title"
            className="font-display text-silver-gradient mt-1 text-3xl leading-[1.08] sm:text-4xl"
          >
            Contributions
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-[#94a3b8]">
          {status === 'ready' && (
            <span>{total} contributions in the past 12 months</span>
          )}
          <a
            href={`https://github.com/${PROFILE.githubUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center border hairline px-3 text-[#e2e8f0] transition-colors duration-200 hover:border-[#f8fafc] hover:bg-[#f8fafc] hover:text-[#080808]"
          >
            @{PROFILE.githubUsername}
          </a>
        </div>
      </div>

      <div className="border hairline bg-[#0b0b0c] p-4 sm:p-6">
        {status === 'loading' && (
          <div
            role="status"
            aria-live="polite"
            className="flex h-[132px] items-center justify-center font-mono text-[11px] text-[#94a3b8]"
          >
            Loading contribution graph...
          </div>
        )}

        {status === 'error' && (
          <div
            role="status"
            aria-live="polite"
            className="flex h-[132px] flex-col items-center justify-center gap-2 text-center font-mono text-[11px] text-[#94a3b8]"
          >
            <span>Unable to load GitHub contributions right now.</span>
            <a
              href={`https://github.com/${PROFILE.githubUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#e2e8f0] underline underline-offset-4 hover:text-[#f8fafc]"
            >
              View profile on GitHub
            </a>
          </div>
        )}

        {status === 'ready' && (
          <>
            <div className="overflow-x-auto pb-2 [scrollbar-width:thin]">
              <div className="inline-block min-w-max">
                {/* Month labels */}
                <div
                  className="mb-2 grid gap-[3px] font-mono text-[11px] text-[#94a3b8]"
                  style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 12px))` }}
                >
                  {weeks.map((_, wi) => {
                    const hit = monthLabels.find((m) => m.index === wi);
                    return (
                      <span key={wi} className="leading-none whitespace-nowrap">
                        {hit ? hit.label : ''}
                      </span>
                    );
                  })}
                </div>

                {/* Contribution squares only (no commit list) */}
                <div
                  role="img"
                  aria-label={`GitHub contribution heatmap for ${PROFILE.githubUsername}: ${total} contributions in the last year`}
                  className="grid gap-[3px]"
                  style={{ gridTemplateColumns: `repeat(${weeks.length}, 12px)` }}
                >
                  {weeks.map((week, wi) => (
                    <div key={wi} className="grid grid-rows-7 gap-[3px]">
                      {Array.from({ length: 7 }).map((__, di) => {
                        const day = week[di] ?? null;
                        if (!day) {
                          return <span key={di} className="h-[12px] w-[12px]" aria-hidden="true" />;
                        }
                        const level = Math.min(4, Math.max(0, day.level)) as 0 | 1 | 2 | 3 | 4;
                        const label = `${day.count} ${day.count === 1 ? 'contribution' : 'contributions'} on ${formatDate(day.date)}`;
                        return (
                          <span
                            key={day.date}
                            title={label}
                            className="h-[12px] w-[12px] rounded-[2px] border border-[#f8fafc]/[0.06]"
                            style={{ backgroundColor: LEVEL_COLORS[level] }}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-4 border-t hairline pt-3 font-mono text-[11px] text-[#94a3b8]">
              <span>Last 12 months</span>
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span>Less</span>
                {([0, 1, 2, 3, 4] as const).map((lvl) => (
                  <span
                    key={lvl}
                    className="h-[11px] w-[11px] rounded-[2px] border border-[#f8fafc]/[0.08]"
                    style={{ backgroundColor: LEVEL_COLORS[lvl] }}
                  />
                ))}
                <span>More</span>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
