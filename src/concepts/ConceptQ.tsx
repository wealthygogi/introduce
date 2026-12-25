import './ConceptQ.css';
import { useDerived } from '../hooks/useDerived';
import { spriteUrl } from '../data/characters';

const KICKER = { ko: '새해 첫 일출', ja: '初日の出', en: 'FIRST SUNRISE' };
const GREETING = {
  ko: '새해 복 많이 받으세요',
  ja: 'あけましておめでとうございます',
  en: 'Happy New Year',
};
const LETTER_BODY = {
  ko: '새해에도 건강하고, 좋은 일만 가득하시길 바랍니다.',
  ja: '新年はお健やかに、良いことだけがたくさんありますように。',
  en: 'Wishing you health and good fortune all year long.',
};
const VOW_TITLE = { ko: '새해의 다짐', ja: '新年の誓い', en: "NEW YEAR'S VOW" };
const DREAM_TITLE = { ko: '첫 꿈', ja: 'はつゆめ', en: 'FIRST DREAM' };
const SHRINES = {
  hakurei: {
    label: { ko: '하쿠레이 신사', ja: '博麗神社', en: 'Hakurei Shrine' },
    icon: '4. Other/[1] Main Characters/Reimu Hakurei.png',
  },
  moriya: {
    label: { ko: '모리야 신사', ja: '守矢神社', en: 'Moriya Shrine' },
    icon: '1. Mainline Games/[10] Fuujinroku ~ Mountain of faith/Suwako Moriya.png',
  },
} as const;

const STARS = [
  { cx: 48, cy: 22, r: 2 },
  { cx: 150, cy: 44, r: 1.5 },
  { cx: 262, cy: 18, r: 2 },
  { cx: 392, cy: 36, r: 1.5 },
  { cx: 486, cy: 14, r: 2 },
  { cx: 592, cy: 40, r: 1.5 },
];

export default function ConceptQ() {
  const d = useDerived();
  const resolution = d.getCustom('resolution', d.freeText);
  const firstDream = d.getCustom('firstDream', '');
  const shrine = d.getCustom('shrine', 'hakurei');
  const shrineInfo = shrine === 'moriya' ? SHRINES.moriya : SHRINES.hakurei;

  return (
    <div id="preview-card" className="card-frame cq-frame">
      <div className="cq-card">
        <svg className="cq-stars" viewBox="0 0 640 64" aria-hidden="true">
          {STARS.map((s, i) => (
            <circle key={i} cx={s.cx} cy={s.cy} r={s.r} fill="#F3EDE4" opacity="0.75" />
          ))}
        </svg>

        <svg className="cq-plum" viewBox="0 0 120 80" aria-hidden="true">
          <path d="M118 78 C 84 62, 52 52, 12 18" fill="none" stroke="#1B1430" strokeWidth="4" strokeLinecap="round" />
          <path d="M64 52 C 60 40, 56 32, 48 24" fill="none" stroke="#1B1430" strokeWidth="2.5" strokeLinecap="round" />
          <g fill="#E86A7A">
            <circle cx="18" cy="16" r="7" />
            <circle cx="32" cy="26" r="5" />
            <circle cx="50" cy="22" r="6" />
          </g>
          <g fill="#FFB38A">
            <circle cx="24" cy="22" r="4" />
            <circle cx="44" cy="30" r="4" />
            <circle cx="58" cy="14" r="4" />
          </g>
          <circle cx="12" cy="26" r="4" fill="#E86A7A" />
        </svg>

        <div className="cq-night">
          <div className="cq-kicker">{KICKER[d.lang]}</div>
          <h2 className="cq-greeting">{GREETING[d.lang]}</h2>
          <p className="cq-letter-body">{LETTER_BODY[d.lang]}</p>

          {firstDream && (
            <div className="cq-dream">
              <span className="cq-dream-tag">{DREAM_TITLE[d.lang]}</span>
              <p className="cq-dream-text">{firstDream}</p>
            </div>
          )}
        </div>

        <svg className="cq-sunrise" viewBox="0 0 640 320" aria-hidden="true">
          <defs>
            <radialGradient id="cq-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFD9A0" stopOpacity="0.85" />
              <stop offset="45%" stopColor="#FFB38A" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FFB38A" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="cq-sun" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFF3C4" />
              <stop offset="55%" stopColor="#FFC46B" />
              <stop offset="100%" stopColor="#FF9E5E" />
            </linearGradient>
          </defs>
          <ellipse cx="320" cy="215" rx="270" ry="175" fill="url(#cq-glow)" />
          <g stroke="#FFD9A0" strokeWidth="6" strokeLinecap="round" opacity="0.32">
            <line x1="440" y1="215" x2="495" y2="215" />
            <line x1="415" y1="270" x2="458" y2="295" />
            <line x1="375" y1="310" x2="400" y2="353" />
            <line x1="320" y1="325" x2="320" y2="375" />
            <line x1="265" y1="310" x2="240" y2="353" />
            <line x1="225" y1="270" x2="182" y2="295" />
            <line x1="200" y1="215" x2="145" y2="215" />
            <line x1="225" y1="160" x2="182" y2="135" />
            <line x1="265" y1="120" x2="240" y2="77" />
            <line x1="320" y1="105" x2="320" y2="55" />
            <line x1="375" y1="120" x2="400" y2="77" />
            <line x1="415" y1="160" x2="458" y2="135" />
          </g>
          <circle cx="320" cy="215" r="148" fill="none" stroke="rgba(255,217,160,0.18)" strokeWidth="1.5" />
          <circle cx="320" cy="215" r="132" fill="none" stroke="rgba(255,217,160,0.28)" strokeWidth="1.5" />
          <circle cx="320" cy="215" r="118" fill="none" stroke="rgba(255,217,160,0.42)" strokeWidth="1.5" />
          <circle cx="320" cy="215" r="100" fill="url(#cq-sun)" />
          <g fill="none" stroke="#F3EDE4" strokeWidth="2" strokeLinecap="round" opacity="0.75">
            <path d="M118 108 q9 -9 18 0 q9 -9 18 0" />
            <path d="M168 86 q7 -7 14 0 q7 -7 14 0" />
            <path d="M462 100 q8 -8 16 0 q8 -8 16 0" />
          </g>
          <path d="M0 235 Q 90 205 180 228 T 360 222 T 640 230 L 640 320 L 0 320 Z" fill="#3B3560" />
          <path d="M0 235 Q 90 205 180 228 T 360 222 T 640 230" fill="none" stroke="#FFB38A" strokeWidth="2" opacity="0.6" />
          <path d="M0 258 Q 130 228 260 250 T 640 246 L 640 320 L 0 320 Z" fill="#1B1430" />
          <path d="M0 258 Q 130 228 260 250 T 640 246" fill="none" stroke="#FFD9A0" strokeWidth="1.5" opacity="0.35" />
          <path d="M0 288 Q 180 262 340 282 T 640 276 L 640 320 L 0 320 Z" fill="#0E1430" />
        </svg>

        <div className="cq-dawn">
          <div className="cq-name">{d.nickname}</div>
          <div className="cq-identity">
            <div className="cq-shrine">
              <img className="px cq-shrine-icon" src={spriteUrl(shrineInfo.icon)} alt="" width={48} height={48} />
              <span>{shrineInfo.label[d.lang]}</span>
            </div>
            <div className="cq-char">
              <img className="px cq-char-icon" src={d.charSrc} alt={d.charName} width={48} height={48} />
              <span>{d.charName}</span>
            </div>
          </div>

          <div className="cq-columns">
            <div className="cq-col">
              <span className="cq-col-label">{d.t.mainSeries}</span>
              <span className="cq-col-value">{d.seriesList.length === 0 ? d.t.notSelected : d.seriesList.map((s) => s.label).join('・')}</span>
            </div>
            <div className="cq-col">
              <span className="cq-col-label">{d.t.acctType}</span>
              <span className="cq-col-value">{d.acctList.length === 0 ? d.t.notSelected : d.acctList.map((a) => a.label).join('・')}</span>
            </div>
            <div className="cq-col">
              <span className="cq-col-label">{d.t.fub}</span>
              <span className="cq-col-value">{d.fubLabel}</span>
            </div>
            <div className="cq-col">
              <span className="cq-col-label">{d.t.parting}</span>
              <span className="cq-col-value">{d.partingLabel}</span>
            </div>
            <div className="cq-col">
              <span className="cq-col-label">{d.t.otherGenre}</span>
              <span className="cq-col-value">{d.otherLabel}</span>
            </div>
          </div>

          {(d.dislike || d.pairing) && (
            <div className="cq-note">
              {d.dislike && <span>{d.t.dislike} {d.dislike}</span>}
              {d.dislike && d.pairing && <span className="cq-sep">·</span>}
              {d.pairing && <span>{d.t.pairing} {d.pairing}</span>}
            </div>
          )}

          {resolution && (
            <div className="cq-vow">
              <span className="cq-vow-tag">{VOW_TITLE[d.lang]}</span>
              <span className="cq-vow-val">{resolution}</span>
            </div>
          )}

          <div className="cq-footer">
            <span>Touhou Project © ZUN</span> · <span>Sprites by Majstek</span>
          </div>
        </div>
      </div>
    </div>
  );
}
