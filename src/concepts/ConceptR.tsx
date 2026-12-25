import './ConceptR.css';
import { useDerived } from '../hooks/useDerived';
import { spriteUrl } from '../data/characters';

const KICKER = { ko: '봉인된 별', ja: '封じられた星', en: 'THE SEALED STAR' };
const EVIDENCE_LINE = {
  ko: '겨울 · 장벽 세계의 이상 현상',
  ja: '冬 · 障壁世界の異常現象',
  en: 'WINTER · BARRIER-WORLD ANOMALY',
};
const CASE_FILE = { ko: '사건 기록', ja: '事件記録', en: 'CASE FILE' };
const SEALED_TAG = { ko: '봉인됨', ja: '封印', en: 'SEALED' };
const UNVERIFIED_TAG = { ko: '미확인', ja: '未確認', en: 'UNVERIFIED' };
const RENKO_ROLE = { ko: '현장 조사', ja: '現場調査', en: 'FIELD RESEARCHER' };
const MARIBEL_ROLE = { ko: '결계 전문', ja: '結界専門', en: 'WARD SPECIALIST' };
const WISH_TITLE = { ko: '조사 기록', ja: '調査記録', en: 'CASE NOTE' };
const GIFT_TITLE = { ko: '요청 증거물', ja: '要請証拠物', en: 'REQUESTED EVIDENCE' };

const SEAL_DOTS = Array.from({ length: 8 }, (_, i) => {
  const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
  return { x: 100 + 72 * Math.cos(a), y: 100 + 72 * Math.sin(a), fill: i % 2 ? '#2FA8A0' : '#6D5BD0' };
});
const SEAL_TICKS = Array.from({ length: 12 }, (_, i) => (i / 12) * 360);
const SNOW_DOTS = [
  { cx: 12, cy: 18, r: 2 },
  { cx: 188, cy: 22, r: 1.5 },
  { cx: 10, cy: 180, r: 2 },
  { cx: 190, cy: 175, r: 1.5 },
  { cx: 100, cy: 8, r: 1.5 },
];

export default function ConceptR() {
  const d = useDerived();
  const caseNote = d.getCustom('caseNote', d.freeText);
  const evidence = d.getCustom('evidence', '');
  const seriesCaption = d.seriesList.length === 0 ? d.t.notSelected : d.seriesList.map((s) => s.label).join(' · ');
  const acctCaption = d.acctList.length === 0 ? d.t.notSelected : d.acctList.map((a) => a.label).join(' · ');

  return (
    <div id="preview-card" className="card-frame cr-frame">
      <div className="cr-card">
        <div className="cr-header">
          <span className="cr-header-file font-dot">{CASE_FILE[d.lang]}</span>
          <span className="cr-header-tags">
            <span className="cr-tag cr-tag-sealed font-dot">{SEALED_TAG[d.lang]}</span>
            <span className="cr-tag cr-tag-unverified font-dot">{UNVERIFIED_TAG[d.lang]}</span>
          </span>
        </div>

        <div className="cr-kicker font-dot">{KICKER[d.lang]}</div>
        <h1 className="cr-title font-serif">{d.nickname}</h1>
        <div className="cr-sub font-dot">{EVIDENCE_LINE[d.lang]}</div>

        <div className="cr-stage">
          <figure className="cr-researcher">
            <img className="px" src={spriteUrl('4. Other/[2] Hifuu Club/Renko Usami.png')} alt="" width={48} height={48} aria-hidden="true" />
            <figcaption>{RENKO_ROLE[d.lang]}</figcaption>
          </figure>

          <div className="cr-seal-stage">
            <svg className="cr-seal" viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="92" fill="none" stroke="#6D5BD0" strokeWidth="2.5" strokeDasharray="470 108" strokeLinecap="round" />
              {SEAL_TICKS.map((deg) => (
                <line key={deg} x1="100" y1="14" x2="100" y2="22" stroke="#C9C2F2" strokeWidth="2" transform={`rotate(${deg} 100 100)`} />
              ))}
              <circle cx="100" cy="100" r="72" fill="none" stroke="#C9C2F2" strokeWidth="1.5" />
              {SEAL_DOTS.map((dot, i) => (
                <circle key={i} cx={dot.x} cy={dot.y} r="4" fill={dot.fill} />
              ))}
              <circle cx="100" cy="100" r="52" fill="none" stroke="#2FA8A0" strokeWidth="1.5" strokeDasharray="6 5" />
              {SNOW_DOTS.map((dot, i) => (
                <circle key={`snow-${i}`} cx={dot.cx} cy={dot.cy} r={dot.r} fill="#FFFFFF" opacity="0.4" />
              ))}
            </svg>
            <div className="cr-hero">
              <img className="px cr-sprite" src={d.charSrc} alt={d.charName} width={64} height={64} />
              <div className="cr-char-name">{d.charName}</div>
            </div>
          </div>

          <figure className="cr-researcher">
            <img className="px" src={spriteUrl('4. Other/[2] Hifuu Club/Maribel Hearn.png')} alt="" width={48} height={48} aria-hidden="true" />
            <figcaption>{MARIBEL_ROLE[d.lang]}</figcaption>
          </figure>
        </div>

        <div className="cr-fav">
          <span className="cr-fav-label">{d.t.bestChar}</span>
          <span className="cr-fav-name">{d.charName}</span>
        </div>
        <div className="cr-row">
          <span className="cr-row-label">{d.t.mainSeries}</span>
          <span className="cr-row-val">{seriesCaption}</span>
        </div>
        <div className="cr-row">
          <span className="cr-row-label">{d.t.acctType}</span>
          <span className="cr-row-val">{acctCaption}</span>
        </div>
        <div className="cr-micro">
          <span>{d.fubLabel}</span>
          <span className="cr-sep">·</span>
          <span>{d.partingLabel}</span>
          <span className="cr-sep">·</span>
          <span>{d.otherLabel}</span>
        </div>
        {(d.dislike || d.pairing) && (
          <div className="cr-micro cr-muted">
            {d.dislike && <span>{d.t.dislike} {d.dislike}</span>}
            {d.dislike && d.pairing && <span className="cr-sep">·</span>}
            {d.pairing && <span>{d.t.pairing} {d.pairing}</span>}
          </div>
        )}
        {caseNote && (
          <div className="cr-wish">
            <span className="cr-wish-tag font-dot">{WISH_TITLE[d.lang]}</span>
            <p className="cr-wish-text">{caseNote}</p>
          </div>
        )}
        {evidence && (
          <div className="cr-gift">
            <span className="cr-gift-tag font-dot">{GIFT_TITLE[d.lang]}</span>
            <span className="cr-gift-val">{evidence}</span>
          </div>
        )}

        <div className="cr-footer font-dot">
          <span>Touhou Project © ZUN</span> · <span>Sprites by Majstek</span>
        </div>
      </div>
    </div>
  );
}
