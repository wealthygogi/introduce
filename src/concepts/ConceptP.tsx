import './ConceptP.css';
import { useDerived } from '../hooks/useDerived';
import { spriteUrl } from '../data/characters';

const KICKER = { ko: '메리 크리스마스', ja: 'メリークリスマス', en: 'MERRY CHRISTMAS' };
const SUB_LINE = {
  ko: '12월 25일 · 환상향의 밤',
  ja: '12月25日 · 幻想郷の夜',
  en: 'DEC 25 · A GENSOKYO NIGHT',
};
const WISH_TITLE = { ko: '올해의 소원', ja: '今年の願い', en: 'WISH' };
const GIFT_TITLE = { ko: '받고 싶은 선물', ja: '欲しいプレゼント', en: 'WANTED GIFT' };

// wy: point on the catenary wire; the bulb hangs 7px below it on a drop wire.
const LIGHTS = [
  { cx: 40, wy: 10.5, fill: '#E8C37A', opacity: 0.55 },
  { cx: 115, wy: 17.2, fill: '#E8C37A', opacity: 0.45 },
  { cx: 190, wy: 21.9, fill: '#E8C37A', opacity: 0.65 },
  { cx: 265, wy: 24.4, fill: '#E8C37A', opacity: 0.5 },
  { cx: 340, wy: 24.9, fill: '#C8453C', opacity: 0.85 },
  { cx: 415, wy: 23.3, fill: '#E8C37A', opacity: 0.6 },
  { cx: 490, wy: 19.6, fill: '#E8C37A', opacity: 0.45 },
  { cx: 565, wy: 13.9, fill: '#E8C37A', opacity: 0.7 },
];
const SNOW_DOTS = [
  { cx: 24, cy: 22, r: 1.5, opacity: 0.45 },
  { cx: 160, cy: 30, r: 1, opacity: 0.35 },
  { cx: 480, cy: 44, r: 1.5, opacity: 0.4 },
  { cx: 548, cy: 24, r: 1, opacity: 0.3 },
  { cx: 340, cy: 64, r: 1.5, opacity: 0.35 },
];

export default function ConceptP() {
  const d = useDerived();
  const wish = d.getCustom('wish', d.freeText);
  const gift = d.getCustom('gift', '');
  const seriesCaption = d.seriesList.length === 0 ? d.t.notSelected : d.seriesList.map((s) => s.label).join(' · ');
  const acctCaption = d.acctList.length === 0 ? d.t.notSelected : d.acctList.map((a) => a.label).join(' · ');

  return (
    <div id="preview-card" className="card-frame cp-frame">
      <div className="cp-card">
        <svg className="cp-lights" viewBox="0 0 640 36" aria-hidden="true">
          <path d="M0 6 Q320 44 640 6" fill="none" stroke="rgba(244,239,230,0.35)" strokeWidth="1" />
          {LIGHTS.map((bulb, i) => (
            <g key={i}>
              <line x1={bulb.cx} y1={bulb.wy} x2={bulb.cx} y2={bulb.wy + 7} stroke="rgba(244,239,230,0.35)" strokeWidth="0.75" />
              <circle cx={bulb.cx} cy={bulb.wy + 7} r="7" fill={bulb.fill} opacity={0.14} />
              <circle cx={bulb.cx} cy={bulb.wy + 7} r="3.2" fill={bulb.fill} opacity={bulb.opacity} />
              <circle cx={bulb.cx - 1} cy={bulb.wy + 6} r="1" fill="#FFFFFF" opacity="0.8" />
            </g>
          ))}
        </svg>

        <svg className="cp-snow" viewBox="0 0 640 80" aria-hidden="true">
          {SNOW_DOTS.map((dot, i) => (
            <circle key={i} cx={dot.cx} cy={dot.cy} r={dot.r} fill="#FFFFFF" opacity={dot.opacity} />
          ))}
        </svg>

        <div className="cp-kicker font-dot">{KICKER[d.lang]}</div>

        <div className="cp-stage">
          <svg className="cp-pine" viewBox="0 0 200 220" aria-hidden="true">
            <defs>
              <linearGradient id="cp-pine-top" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#2E6E5E" />
                <stop offset="1" stopColor="#1E5A4E" />
              </linearGradient>
              <linearGradient id="cp-pine-mid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#1B4A48" />
                <stop offset="1" stopColor="#14403F" />
              </linearGradient>
              <linearGradient id="cp-pine-base" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#123B3A" />
                <stop offset="1" stopColor="#0B1B2B" />
              </linearGradient>
            </defs>
            <path d="M100 18 L120 60 L109 60 L125 94 L75 94 L91 60 L80 60 Z" fill="url(#cp-pine-top)" />
            <path d="M100 82 L132 130 L120 130 L138 168 L62 168 L80 130 L68 130 Z" fill="url(#cp-pine-mid)" />
            <path d="M100 148 L136 196 L124 196 L144 212 L56 212 L76 196 L64 196 Z" fill="url(#cp-pine-base)" />
            <rect x="94" y="212" width="12" height="8" fill="#0B1B2B" />
            <path d="M88 44 L100 20 L112 44" fill="none" stroke="rgba(244,239,230,0.55)" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
            {[
              { cx: 88, cy: 72, fill: '#E8C37A' },
              { cx: 116, cy: 124, fill: '#C8453C' },
              { cx: 84, cy: 148, fill: '#BFE3D0' },
              { cx: 118, cy: 188, fill: '#E8C37A' },
              { cx: 82, cy: 192, fill: '#C8453C' },
            ].map((o, i) => (
              <g key={i}>
                <line x1={o.cx} y1={o.cy - 8} x2={o.cx} y2={o.cy} stroke="rgba(244,239,230,0.4)" strokeWidth="0.75" />
                <circle cx={o.cx} cy={o.cy} r="3.2" fill={o.fill} opacity="0.9" />
                <circle cx={o.cx - 1} cy={o.cy - 1} r="1" fill="#FFFFFF" opacity="0.8" />
              </g>
            ))}
            <circle cx="100" cy="10" r="10" fill="#E8C37A" opacity="0.15" />
            <path d="M100 0 L102.3 7.7 L110 10 L102.3 12.3 L100 20 L97.7 12.3 L90 10 L97.7 7.7 Z" fill="#E8C37A" opacity="0.95" />
          </svg>

          <figure className="cp-club">
            <img className="px" src={spriteUrl('4. Other/[2] Hifuu Club/Renko Usami.png')} alt="" width={48} height={48} aria-hidden="true" />
          </figure>

          <div className="cp-hero">
            <img className="px cp-sprite" src={d.charSrc} alt={d.charName} width={64} height={64} />
            <div className="cp-char-name">{d.charName}</div>
          </div>

          <figure className="cp-club">
            <img className="px" src={spriteUrl('4. Other/[2] Hifuu Club/Maribel Hearn.png')} alt="" width={48} height={48} aria-hidden="true" />
          </figure>
        </div>

        <h1 className="cp-title font-serif">{d.nickname}</h1>
        <div className="cp-sub font-dot">{SUB_LINE[d.lang]}</div>

        <div className="cp-info">
          <div className="cp-fav">
            <span className="cp-fav-label">{d.t.bestChar}</span>
            <span className="cp-fav-name">{d.charName}</span>
          </div>
          <div className="cp-row">
            <span className="cp-row-label">{d.t.mainSeries}</span>
            <span className="cp-row-val">{seriesCaption}</span>
          </div>
          <div className="cp-row">
            <span className="cp-row-label">{d.t.acctType}</span>
            <span className="cp-row-val">{acctCaption}</span>
          </div>
          <div className="cp-micro">
            <span>{d.fubLabel}</span>
            <span className="cp-sep">·</span>
            <span>{d.partingLabel}</span>
            <span className="cp-sep">·</span>
            <span>{d.otherLabel}</span>
          </div>
          {(d.dislike || d.pairing) && (
            <div className="cp-micro cp-muted">
              {d.dislike && <span>{d.t.dislike} {d.dislike}</span>}
              {d.dislike && d.pairing && <span className="cp-sep">·</span>}
              {d.pairing && <span>{d.t.pairing} {d.pairing}</span>}
            </div>
          )}
        </div>

        {wish && (
          <div className="cp-wish">
            <span className="cp-wish-tag font-dot">{WISH_TITLE[d.lang]}</span>
            <p className="cp-wish-text">{wish}</p>
          </div>
        )}
        {gift && (
          <div className="cp-gift">
            <span className="cp-gift-tag font-dot">{GIFT_TITLE[d.lang]}</span>
            <span className="cp-gift-val">{gift}</span>
          </div>
        )}

        <div className="cp-footer font-dot">
          <span>Touhou Project © ZUN</span> · <span>Sprites by Majstek</span>
        </div>
      </div>
    </div>
  );
}
