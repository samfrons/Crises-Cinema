import type { ReactNode } from 'react';
import scenariosData from '../../data/scenarios.json';
import atlasData from '../../data/atlas.json';
import dispatchesData from '../../data/dispatches.json';
import prepData from '../../data/preparedness-meta.json';
import reelData from '../../data/reel.json';
import summaryData from '../../data/summary.json';
import './gallery.css';

/**
 * Tonight's bill: the front-of-house overview of every screen on the site.
 * The Control Room is billed as the feature attraction; the companion pages
 * follow as lobby cards. Server component, no JS. Every count below is read
 * from a committed data file and carries that file's build date.
 */

type Scenario = { id: string; title: string; date: string; location: string; hazard: string };
const scenarios = scenariosData as unknown as { generated: string; playable: Scenario[]; stubs: unknown[] };
const atlas = atlasData as unknown as { generated: string; places: unknown[]; pinnedFilms: number };
const dispatches = dispatchesData as unknown as {
  generated: string; totalIndexed: number; subs: unknown[]; indexAfter: string;
};
const prep = prepData as unknown as { generated: string; layersLoaded: string[]; countryCount: number };
const reel = reelData as unknown as { generated: string; clips: unknown[] };
const summary = summaryData as unknown as { generated: string; total: number; decades: unknown[] };

const fmt = (n: number) => n.toLocaleString('en-US');

const S = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

function Motif({ children, size = 64 }: { children: ReactNode; size?: number }) {
  return (
    <svg className="pg-motif" viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" focusable="false" {...S}>
      {children}
    </svg>
  );
}

type Card = {
  href: string;
  eyebrow: string;
  title: string;
  blurb: string;
  motif: ReactNode;
  stats?: { n: string; label: string }[];
  source?: string;
};

/** The three big companions: each gets its numbers on the card. */
const MAJOR: Card[] = [
  {
    href: '/atlas',
    eyebrow: 'No. 2 — the map',
    title: 'The Atlas of Ruin',
    blurb: 'Every catastrophe pinned to the place its synopsis swears it happened. Tokyo has a lot to answer for.',
    stats: [
      { n: fmt(atlas.places.length), label: 'named places' },
      { n: fmt(atlas.pinnedFilms), label: 'films pinned' },
    ],
    source: `From TMDB synopses · built ${atlas.generated}`,
    motif: (
      <Motif>
        <circle cx="32" cy="30" r="20" />
        <ellipse cx="32" cy="30" rx="8" ry="20" />
        <path d="M12 30h40M15 20h34M15 40h34" />
        <path d="M32 62c-5-7-8-10-8-14a8 8 0 0116 0c0 4-3 7-8 14z" fill="var(--paper-lit)" />
        <circle cx="32" cy="48" r="2.5" />
      </Motif>
    ),
  },
  {
    href: '/preparedness',
    eyebrow: 'No. 3 — the field report',
    title: 'The Last Mile',
    blurb: 'International indices and public inquiries ask who is actually ready. Hollywood always assumed somebody was.',
    stats: [
      { n: fmt(prep.countryCount), label: 'countries' },
      { n: fmt(prep.layersLoaded.length), label: 'data layers' },
    ],
    source: `Publishers named per layer · built ${prep.generated}`,
    motif: (
      <Motif>
        <path d="M24 56v-5h16v5M20 56h24" />
        <path d="M24 51v-9a8 8 0 0116 0v9z" />
        <path d="M32 42V32" />
        <path d="M32 24v-6M20 28l-4-4M44 28l4-4M14 38h-5M50 38h5" />
        <path d="M6 15h14v8H6zM44 15h14v8H44z" strokeDasharray="2 3" />
      </Motif>
    ),
  },
  {
    href: '/dispatches',
    eyebrow: 'No. 4 — the control group',
    title: 'Dispatches from the Ground',
    blurb: 'The real thing, as filmed by whoever was standing nearest, filed under the same eleven families as the movies.',
    stats: [
      { n: fmt(dispatches.totalIndexed), label: 'posts indexed' },
      { n: fmt(dispatches.subs.length), label: 'communities' },
    ],
    source: `Arctic Shift archive of Reddit · built ${dispatches.generated}`,
    motif: (
      <Motif>
        <path d="M32 24v36M26 60h12M26 40l6-8 6 8M22 52l10-12 10 12" />
        <circle cx="32" cy="20" r="3" />
        <path d="M24 14a11 11 0 000 12M40 14a11 11 0 010 12M18 9a19 19 0 000 22M46 9a19 19 0 010 22" />
      </Motif>
    ),
  },
];

/** The short subjects. */
const MINOR: Card[] = [
  {
    href: '/reel',
    eyebrow: 'From the vault',
    title: 'The First Reels',
    blurb: `${reel.clips.length} public-domain films, 1900 to 1930, back when a tripod in the wreckage counted as a feature.`,
    motif: (
      <Motif size={44}>
        <circle cx="28" cy="28" r="20" />
        <circle cx="28" cy="28" r="3" />
        <circle cx="28" cy="15" r="4.5" />
        <circle cx="28" cy="41" r="4.5" />
        <circle cx="15" cy="28" r="4.5" />
        <circle cx="41" cy="28" r="4.5" />
        <path d="M48 44l12-7v22l-12-7z" />
      </Motif>
    ),
  },
  {
    href: '/catalogue',
    eyebrow: 'The index',
    title: 'The Catalogue',
    blurb: `All ${fmt(summary.total)} films, one page a decade, no filters and no posters. For readers who like it plain.`,
    motif: (
      <Motif size={44}>
        <rect x="8" y="24" width="38" height="28" rx="1.5" />
        <path d="M14 18h38v28" />
        <path d="M20 12h38v28" />
        <path d="M14 34h26M14 40h26M14 46h16" />
      </Motif>
    ),
  },
  {
    href: '/methodology',
    eyebrow: 'The small print',
    title: 'Methodology',
    blurb: 'How 105 disaster types became eleven, who decided, and an honest account of what the chart left out.',
    motif: (
      <Motif size={44}>
        <path d="M32 6v32M23 15h18" />
        <path d="M32 38l-3-6M32 38l3-6" />
        <path d="M10 46h44M10 52h44M10 58h28" />
      </Motif>
    ),
  },
];

function year(date: string) {
  return date.slice(0, 4);
}

export default function ProgrammeGallery() {
  const { playable, stubs } = scenarios;

  return (
    <section className="pg" id="programme" aria-labelledby="pg-title">
      <div className="wrap">
        <p className="eyebrow">Tonight’s bill · eight screens</p>
        <h2 className="section-title" id="pg-title">Now showing at Crises Cinema</h2>
        <p className="lede">
          Hollywood has spent a century rehearsing the end of the world. This house runs the
          rehearsals and the real thing side by side: a game on real clocks, a map of fictional
          ruin, the record from the ground, and a hard look at who is actually ready.
        </p>

        {/* ── The feature attraction ─────────────────────────────────────── */}
        <article className="pg-feature" aria-labelledby="pg-feature-title">
          <div className="pg-feature-bill">
            <p className="pg-feature-eyebrow">
              <span className="pg-badge">Feature attraction</span>
              <span>An interactive game</span>
            </p>
            <h3 className="pg-feature-title" id="pg-feature-title">
              <a href="/control-room">The Control Room</a>
            </h3>
            <p className="pg-feature-tag">You are the emergency chief. The clock is real.</p>
            <p className="pg-feature-blurb">
              Real disasters, replayed on their real clocks. You see only what officials could see at
              each moment, you make the calls, and the debrief sets your choices beside what they did
              and what the inquiry found. Every fact is sourced; where the record is silent, the game
              says so.
            </p>
            <a className="pg-cta" href="/control-room">
              Take the chair <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="pg-feature-desk">
            <p className="pg-desk-h">
              On the desk · {playable.length} playable
              {stubs.length > 0 ? ` · ${stubs.length} in research` : ''}
            </p>
            <ol className="pg-tickets">
              {playable.map((s, i) => (
                <li key={s.id}>
                  <a className="pg-ticket" href={`/control-room/${s.id}`}>
                    <span className="pg-ticket-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    <span className="pg-ticket-body">
                      <span className="pg-ticket-title">{s.title}</span>
                      <span className="pg-ticket-meta">
                        {s.location} · {year(s.date)} · {s.hazard}
                      </span>
                    </span>
                    <span className="pg-ticket-go" aria-hidden="true">Play →</span>
                  </a>
                </li>
              ))}
            </ol>
            <p className="pg-source">Scenarios validated at build · {scenarios.generated.slice(0, 10)}</p>
          </div>
        </article>

        {/* ── Also showing ───────────────────────────────────────────────── */}
        <h3 className="pg-row-h">Also showing</h3>
        <ul className="pg-grid pg-grid-major">
          {MAJOR.map((c) => (
            <li key={c.href}>
              <a className="pg-card" href={c.href}>
                <span className="pg-eyebrow">{c.eyebrow}</span>
                {c.motif}
                <span className="pg-title">{c.title}</span>
                <span className="pg-blurb">{c.blurb}</span>
                {c.stats && (
                  <span className="pg-stats">
                    {c.stats.map((s) => (
                      <span key={s.label} className="pg-stat">
                        <b>{s.n}</b>
                        <span>{s.label}</span>
                      </span>
                    ))}
                  </span>
                )}
                {c.source && <span className="pg-source">{c.source}</span>}
                <span className="pg-go" aria-hidden="true">Step inside →</span>
              </a>
            </li>
          ))}
        </ul>

        <h3 className="pg-row-h">Short subjects</h3>
        <ul className="pg-grid pg-grid-minor">
          {MINOR.map((c) => (
            <li key={c.href}>
              <a className="pg-card pg-card-sm" href={c.href}>
                {c.motif}
                <span className="pg-sm-text">
                  <span className="pg-eyebrow">{c.eyebrow}</span>
                  <span className="pg-title">{c.title}</span>
                  <span className="pg-blurb">{c.blurb}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <p className="pg-main">
          <span>And the main feature, below:</span>{' '}
          <a href="#reel">Disasters by the Decade — {summary.decades.length} decades of Hollywood’s fears ↓</a>
        </p>
      </div>
    </section>
  );
}
