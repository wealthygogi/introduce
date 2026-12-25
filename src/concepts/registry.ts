import type { Messages, Lang } from '../data/i18n';

/**
 * 컨셉 전용 커스텀 입력 필드 정의.
 * 값은 FormState.custom[key] 에 저장되고, 비어 있으면 각 컨셉 tsx 가 넘기는
 * 자동값(useDerived().getCustom(key, fallback))이 대신 쓰인다.
 * placeholder 는 그 자동/예시값 힌트(언어 무관).
 */
export interface CustomFieldDef {
  key: string;
  label: Record<Lang, string>;
  placeholder?: string;
  maxLength?: number;
  type?: 'text' | 'select';
  options?: { value: string; label: Record<Lang, string> }[];
}

export interface ConceptDef {
  id: string;
  /** lookup function for localized display name */
  name: (t: Messages) => string;
  desc: (t: Messages) => string;
  /** filename slug used when downloading */
  slug: string;
  /** path to a representative sprite, relative to BASE_URL + 'Touhou 16x16 Mini Pack Full/' */
  sprite: string;
  /** preview thumbnail label (short Latin/decorative tag) */
  tag: string;
  /** 이 컨셉 전용 커스텀 입력 필드(선택). FormPanel 이 렌더한다. */
  customFields?: CustomFieldDef[];
  /** 랜덤 스탯(닉네임 시드 + 다시뽑기)을 쓰는 컨셉이면 true → 프리뷰 툴바에 🎲 버튼 표시 */
  hasRandomStats?: boolean;
}

export const CONCEPTS: ConceptDef[] = [
  {
    id: 'p',
    name: (t) => t.conceptP,
    desc: (t) => t.conceptPDesc,
    slug: 'christmas',
    sprite: '4. Other/[2] Hifuu Club/Renko Usami.png',
    tag: 'CHRISTMAS',
    customFields: [
      { key: 'wish', label: { ko: '올해의 소원', ja: '今年の願い', en: 'Wish' }, placeholder: '트친 만나기', maxLength: 60 },
      { key: 'gift', label: { ko: '받고 싶은 선물', ja: '欲しいプレゼント', en: 'Wanted gift' }, placeholder: '스펠 카드 한 장', maxLength: 30 },
    ],
  },
  {
    id: 'q',
    name: (t) => t.conceptQ,
    desc: (t) => t.conceptQDesc,
    slug: 'newyear',
    sprite: '4. Other/[1] Main Characters/Reimu Hakurei.png',
    tag: 'FIRST SUNRISE',
    customFields: [
      {
        key: 'shrine',
        type: 'select',
        label: { ko: '신사', ja: '神社', en: 'Shrine' },
        options: [
          { value: 'hakurei', label: { ko: '하쿠레이 신사', ja: '博麗神社', en: 'Hakurei Shrine' } },
          { value: 'moriya', label: { ko: '모리야 신사', ja: '守矢神社', en: 'Moriya Shrine' } },
        ],
      },
      { key: 'resolution', label: { ko: '올해의 목표', ja: '今年の目標', en: "This year's goal" }, placeholder: '매일 한 장씩', maxLength: 60 },
      { key: 'firstDream', label: { ko: '첫 꿈', ja: 'はつゆめ', en: 'First dream' }, placeholder: '눈 내리는 겐소쿄', maxLength: 40 },
    ],
  },
  {
    id: 'r',
    name: (t) => t.conceptR,
    desc: (t) => t.conceptRDesc,
    slug: 'sealed-star',
    sprite: '4. Other/[2] Hifuu Club/Renko Usami.png',
    tag: 'SEALED STAR',
    customFields: [
      { key: 'caseNote', label: { ko: '사건 기록', ja: '事件記録', en: 'Case note' }, placeholder: '장벽 너머에서 별이 떴다', maxLength: 60 },
      { key: 'evidence', label: { ko: '요청 증거물', ja: '要請証拠物', en: 'Requested evidence' }, placeholder: '스펠 카드 한 장', maxLength: 30 },
    ],
  },
  {
    id: 's',
    name: (t) => t.conceptS,
    desc: (t) => t.conceptSDesc,
    slug: 'scarlet-invitation',
    sprite: '1. Mainline Games/[6] Koumakyou ~ Embodiment of Scarlet Devil/Remilia Scarlet.png',
    tag: 'INVITE',
  },
  {
    id: 't',
    name: (t) => t.conceptT,
    desc: (t) => t.conceptTDesc,
    slug: 'sns-profile',
    sprite: '1. Mainline Games/[9] Kaeizuka ~ Phantasmagoria of Flower View/Aya Shameimaru.png',
    tag: 'PROFILE',
    customFields: [
      { key: 'handle', label: { ko: '아이디', ja: 'ID', en: 'Handle' }, placeholder: '@gensokyo', maxLength: 20 },
    ],
  },
  {
    id: 'u',
    name: (t) => t.conceptU,
    desc: (t) => t.conceptUDesc,
    slug: 'polaroid',
    sprite: '1. Mainline Games/[6] Koumakyou ~ Embodiment of Scarlet Devil/Sakuya Izayoi.png',
    tag: 'POLAROID',
  },
  {
    id: 'v',
    name: (t) => t.conceptV,
    desc: (t) => t.conceptVDesc,
    slug: 'save-slot',
    sprite: '1. Mainline Games/[6] Koumakyou ~ Embodiment of Scarlet Devil/Cirno.png',
    tag: 'SAVE',
    hasRandomStats: true,
  },
  {
    id: 'w',
    name: (t) => t.conceptW,
    desc: (t) => t.conceptWDesc,
    slug: 'eientei-flyer',
    sprite: '1. Mainline Games/[8] Eiyashou ~ Imperishable Night/Reisen Udonge Inaba.png',
    tag: 'FLYER',
  },
  {
    id: 'x',
    name: (t) => t.conceptX,
    desc: (t) => t.conceptXDesc,
    slug: 'sealing-club-file',
    sprite: '4. Other/[2] Hifuu Club/Renko Usami.png',
    tag: 'DOSSIER',
  },
  {
    id: 'y',
    name: (t) => t.conceptY,
    desc: (t) => t.conceptYDesc,
    slug: 'sticker-diary',
    sprite: '1. Mainline Games/[11] Chireiden ~ Subterranean Animism/Koishi Komeiji.png',
    tag: 'DIARY',
  },
];

export function findConcept(id: string): ConceptDef | undefined {
  return CONCEPTS.find((c) => c.id === id);
}
