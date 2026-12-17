export type TrophyDef = {
  id: string;
  nameHe: string;
  emoji: string;
  /** Filename inside the trophy asset folder selected by assetKind. */
  imageFilename?: string;
  /** Teacher trophies use assets/trophies/teacher; personal trophies use assets/trophies/personal. */
  assetKind?: 'teacher' | 'personal';
  /** Medals and certificates each have their own display, separate from cups. */
  displayKind?: 'medal' | 'certificate';
  /** The image includes its own hanging ribbon. */
  includesRibbon?: boolean;
  /** Marks a real-world trophy that was recreated inside the game. */
  realWorld?: boolean;
  /** Optional fixed context line for a specific real-world trophy. */
  detailLineHe?: string;
};

// Teachers pick from these when awarding a trophy.
// Trophy themes without an imageFilename keep using their emoji until a
// matching realistic trophy asset is created.
export const TROPHY_THEMES: TrophyDef[] = [
  {
    id: 'effort',
    nameHe: 'גביע המאמץ',
    emoji: '🏆',
    imageFilename: 'effort.png',
  },
  {
    id: 'kindness',
    nameHe: 'גביע החברות',
    emoji: '💝',
    imageFilename: 'kindness.png',
  },
  {
    id: 'creativity',
    nameHe: 'גביע היצירתיות',
    emoji: '🎨',
    imageFilename: 'creativity.png',
  },
  {
    id: 'curiosity',
    nameHe: 'גביע הסקרנות',
    emoji: '🔍',
    imageFilename: 'curiosity.png',
  },
  {
    id: 'leadership',
    nameHe: 'גביע המנהיגות',
    emoji: '👑',
    imageFilename: 'leadership.png',
  },
  {
    id: 'growth',
    nameHe: 'גביע ההתקדמות',
    emoji: '🌱',
    imageFilename: 'growth.png',
  },
];

export const CESARIA_REAL_TROPHY_THEME_ID =
  'cesaria_summer_u6_third_2026';

export const CESARIA_CHAMPION_TROPHY_THEME_ID =
  'cesaria_israel_u6_champion_2026';

export const LANDRA_CHAMPION_TROPHY_THEME_ID = 'landra_kiryat_ono_champion';
export const LANDRA_CHESS_MEDAL_THEME_ID = 'landra_silver_chess_medal';

export const CESARIA_CHESS_CERTIFICATE_THEME_ID = 'cesaria_chess_excellence_first_rating';

export const PERSONAL_TROPHY_THEMES: TrophyDef[] = [
  {
    id: CESARIA_CHESS_CERTIFICATE_THEME_ID,
    nameHe: 'תעודת הצטיינות בשחמט',
    emoji: '📜',
    imageFilename: 'cesaria-chess-excellence-first-rating.png',
    assetKind: 'personal',
    displayKind: 'certificate',
    realWorld: true,
  },
  {
    id: LANDRA_CHAMPION_TROPHY_THEME_ID,
    nameHe: 'גביע אלופה – מועדון השחמט קריית אונו',
    emoji: '🏆',
    imageFilename: 'landra-kiryat-ono-champion-replica.png',
    assetKind: 'personal',
    realWorld: true,
  },
  {
    id: LANDRA_CHESS_MEDAL_THEME_ID,
    nameHe: 'מדליית שחמט מכסף',
    emoji: '🏅',
    imageFilename: 'landra-silver-chess-medal-replica.png',
    assetKind: 'personal',
    displayKind: 'medal',
    includesRibbon: true,
    realWorld: true,
  },
  {
    id: CESARIA_REAL_TROPHY_THEME_ID,
    nameHe: 'גביע אליפות הקיץ עד גיל 6',
    emoji: '🏆',
    imageFilename: 'cesaria-summer-u6-third-2026.png',
    assetKind: 'personal',
    realWorld: true,
    detailLineHe: 'ראשון לציון · יולי 2026',
  },
  {
    id: CESARIA_CHAMPION_TROPHY_THEME_ID,
    nameHe: 'גביע אלופת ישראל עד גיל 6',
    emoji: '🏆',
    imageFilename: 'cesaria-israel-u6-champion-2026.png',
    assetKind: 'personal',
    realWorld: true,
    detailLineHe: '2026',
  },
];

// Personal awards from the two reference photos. Unknown competition details are not inferred.
const CESARIA_DRAFT_AWARDS = [
  { key: 'kiryat-ono-champion-5787', name: 'גביע אלופה – קריית אונו', caption: 'אלופה, מועדון השחמט קריית אונו, תשפ״ז', medal: false },
  { key: 'kiryat-ono-kindergarten-shavuot', name: 'גביע מקום ראשון – ילדי גן', caption: 'מקום ראשון, ילדי גן, מועדון השחמט קריית אונו, שבועות', medal: false },
  { key: 'kiryat-ono-silver-champion', name: 'גביע אלופה – גביע כסף', caption: 'אלופה, מועדון השחמט קריית אונו', medal: false },
  { key: 'petah-tikva-passover-chicks', name: 'גביע מקום ראשון – אפרוחים', caption: 'מקום ראשון, אפרוחים, אליפות פסח, פתח תקווה', medal: false },
  { key: 'kiryat-ono-first-grade-summer', name: 'גביע מקום ראשון – כיתות א׳', caption: 'מקום ראשון, כיתות א׳, מועדון השחמט קריית אונו, קיץ', medal: false },
  { key: 'rishon-girls-teams-u1400', name: 'מדליית אליפות הקיץ לקבוצות בנות', caption: 'מהיר עד 1400, מועדון ראשון לציון, 2026', medal: true },
  { key: 'u7-qualifier-preparation-second', name: 'מדליית מקום שני – הכנה למוקדמות', caption: 'מקום שני, הכנה למוקדמות גיל 7', medal: true },
  { key: 'gold-round-logo', name: 'מדליה מוזהבת – סמל מועדון', caption: 'מדליה מאוסף השחמט האישי · פרטי התחרות טרם אומתו', medal: true },
  { key: 'chess-triangle', name: 'מדליית שחמט משולשת', caption: 'מדליה מאוסף השחמט האישי · פרטי התחרות טרם אומתו', medal: true },
  { key: 'gold-round-multiple-logos', name: 'מדליה מוזהבת – סמלי ארגונים', caption: 'מדליה מאוסף השחמט האישי · פרטי התחרות טרם אומתו', medal: true },
] as const;

const CESARIA_DRAFT_DEFINITIONS: TrophyDef[] = CESARIA_DRAFT_AWARDS.map(award => ({
  id: `cesaria_${award.key}`,
  nameHe: award.name,
  emoji: award.medal ? '🏅' : '🏆',
  assetKind: 'personal',
  realWorld: true,
  imageFilename: `cesaria-${award.key}-replica.png`,
  ...(award.medal ? { displayKind: 'medal' as const, includesRibbon: true } : {}),
}));

export type TrophyGrantEntry = {
  id: string;
  trophyTheme: string;
  caption: string;
  awardedAt: number;
};

export type PersonalTrophyGrant = {
  studentNames: string[];
  /** When supplied, match only the exact login name, never the display name. */
  studentLoginNames?: string[];
  trophy: TrophyGrantEntry;
};

export const CESARIA_REAL_TROPHY_GRANT: PersonalTrophyGrant = {
  studentNames: ['קיסריה טראכטנברג', 'קיסריה'],
  trophy: {
    id: 'personal:cesaria:summer-u6-third-2026',
    trophyTheme: CESARIA_REAL_TROPHY_THEME_ID,
    caption: 'זכייה במקום השלישי באליפות הקיץ עד גיל 6',
    // Replaced with Date.now() when the trophy is actually granted in the game.
    awardedAt: 0,
  },
};

export const CESARIA_CHAMPION_TROPHY_GRANT: PersonalTrophyGrant = {
  studentNames: [...CESARIA_REAL_TROPHY_GRANT.studentNames],
  trophy: {
    id: 'personal:cesaria:israel-u6-champion-2026',
    trophyTheme: CESARIA_CHAMPION_TROPHY_THEME_ID,
    caption: 'זכייה בתואר אלופת ישראל בשחמט עד גיל 6 לשנת 2026',
    awardedAt: 0,
  },
};

export const LANDRA_PERSONAL_TROPHY_GRANT: PersonalTrophyGrant = {
  studentNames: [],
  studentLoginNames: ['לנדרהט'],
  trophy: {
    id: 'personal:landra:kiryat-ono-champion',
    trophyTheme: LANDRA_CHAMPION_TROPHY_THEME_ID,
    caption: 'זכייה בתואר אלופה במועדון השחמט קריית אונו',
    awardedAt: 0,
  },
};

export const LANDRA_PERSONAL_MEDAL_GRANT: PersonalTrophyGrant = {
  studentNames: [],
  studentLoginNames: ['לנדרהט'],
  trophy: {
    id: 'personal:landra:silver-chess-medal',
    trophyTheme: LANDRA_CHESS_MEDAL_THEME_ID,
    caption: 'מדליה מאוסף השחמט האישי',
    awardedAt: 0,
  },
};

export const CESARIA_CHESS_CERTIFICATE_GRANT: PersonalTrophyGrant = {
  studentNames: [...CESARIA_REAL_TROPHY_GRANT.studentNames],
  trophy: {
    id: 'personal:cesaria:chess-excellence-first-rating',
    trophyTheme: CESARIA_CHESS_CERTIFICATE_THEME_ID,
    caption: 'על צבירת דירוג ראשון והצלחה מדהימה בתחרות הארצית! אני גאה בהישג המרשים ומאחל המשך הצלחה!',
    awardedAt: 0,
  },
};

export const PERSONAL_TROPHY_GRANTS: PersonalTrophyGrant[] = [
  CESARIA_CHESS_CERTIFICATE_GRANT,
  LANDRA_PERSONAL_TROPHY_GRANT,
  LANDRA_PERSONAL_MEDAL_GRANT,
  CESARIA_REAL_TROPHY_GRANT,
  CESARIA_CHAMPION_TROPHY_GRANT,
  ...CESARIA_DRAFT_AWARDS.map(award => ({
    studentNames: [...CESARIA_REAL_TROPHY_GRANT.studentNames],
    trophy: {
      id: `personal:cesaria:${award.key}`,
      trophyTheme: `cesaria_${award.key}`,
      caption: award.caption,
      awardedAt: 0,
    },
  })),
];

/** Returns draft entries for the read-only local preview, never for login. */
export function previewCesariaDraftAwards(trophies: TrophyGrantEntry[]): TrophyGrantEntry[] {
  const existingIds = new Set(trophies.map(trophy => trophy.id));
  const start = Math.max(Date.now(), ...trophies.map(trophy => trophy.awardedAt + 1));
  return [...trophies, ...CESARIA_DRAFT_AWARDS.flatMap((award, index) => {
    const id = `personal:cesaria:${award.key}`;
    if (existingIds.has(id)) return [];
    return [{
      id,
      trophyTheme: `cesaria_${award.key}`,
      caption: award.caption,
      awardedAt: start + index,
    }];
  })];
}

export function isMedalTheme(themeId: string): boolean {
  return getTrophyDefinition(themeId)?.displayKind === 'medal';
}

export function isCertificateTheme(themeId: string): boolean {
  return getTrophyDefinition(themeId)?.displayKind === 'certificate';
}

function normalizedStudentName(name: string): string {
  return name.trim().replace(/\s+/g, ' ');
}

/**
 * Adds configured personal trophies without mutating the supplied student.
 * The stable trophy id makes the grant idempotent across repeated logins.
 */
export function applyPersonalTrophyGrants<
  T extends { name: string; loginName?: string | null; trophies: TrophyGrantEntry[] }
>(student: T): { student: T; changed: boolean } {
  const studentName = normalizedStudentName(student.name);
  let trophies = student.trophies;
  let changed = false;

  for (const grant of PERSONAL_TROPHY_GRANTS) {
    const matchesStudent = grant.studentLoginNames
      ? grant.studentLoginNames.some(
          login => login === student.loginName?.trim()
        )
      : grant.studentNames.some(
          name => normalizedStudentName(name) === studentName
        );
    if (!matchesStudent) continue;

    if (trophies.some(trophy => trophy.id === grant.trophy.id)) continue;

    trophies = [
      ...trophies,
      {
        ...grant.trophy,
        // Trophy-room placement follows the order trophies enter the game,
        // while the real competition date is displayed separately in detailLineHe.
        awardedAt: Date.now(),
      },
    ];
    changed = true;
  }

  return changed
    ? { student: { ...student, trophies }, changed: true }
    : { student, changed: false };
}

export function getTrophyDefinition(themeId: string): TrophyDef | undefined {
  return (
    TROPHY_THEMES.find(theme => theme.id === themeId) ??
    PERSONAL_TROPHY_THEMES.find(theme => theme.id === themeId) ??
    CESARIA_DRAFT_DEFINITIONS.find(theme => theme.id === themeId)
  );
}

export function isPersonalTrophyTheme(themeId: string): boolean {
  return PERSONAL_TROPHY_THEMES.some(theme => theme.id === themeId) ||
    CESARIA_DRAFT_DEFINITIONS.some(theme => theme.id === themeId);
}

// Teacher badges add cosmetic flourishes to companion
export type BadgeDef = {
  id: string;
  nameHe: string;
  emoji: string;
  flourishKind: 'glow' | 'sparkle' | 'aura' | 'accessory';
};

export const BADGES: BadgeDef[] = [
  { id: 'gold_glow', nameHe: 'הילת זהב', emoji: '✨', flourishKind: 'glow' },
  {
    id: 'star_sparkle',
    nameHe: 'ניצוצות כוכב',
    emoji: '⭐',
    flourishKind: 'sparkle',
  },
  { id: 'rainbow_aura', nameHe: 'הילת קשת', emoji: '🌈', flourishKind: 'aura' },
  { id: 'crown', nameHe: 'כתר קטן', emoji: '👑', flourishKind: 'accessory' },
  { id: 'wings', nameHe: 'כנפיים קטנות', emoji: '🪶', flourishKind: 'accessory' },
];
