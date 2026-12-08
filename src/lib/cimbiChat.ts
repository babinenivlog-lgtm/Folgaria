import { RECIPES, CIMBI_PLAN_RECIPE_PREFIX, type Recipe } from '@/data/recipes';
import { CIMBI_HUTS, type CimbiHut } from '@/data/cimbiData';
import { SKI_NETWORKS, type Difficulty, type SectorId } from '@/data/skiArea';
import type { ChatMessage } from '@/types/database';

export interface CimbiBotMessage {
  id: string;
  text: string;
  chips: string[];
}

export interface CimbiUserTurn {
  id: string;
  text: string;
}

interface PendingRoute {
  sector: SectorId;
  stage: 'from' | 'level' | 'to';
  from?: string;
  level?: Difficulty | 'barmelyik';
}

export interface CimbiMemory {
  pendingRoute: PendingRoute | null;
  lastArea: CimbiPreferredArea;
  fallbackCount: number;
}

type CimbiPreferredArea = 'folgaria' | 'lavarone';

export const GREETING: CimbiBotMessage = {
  id: 'greeting',
  text:
    'Szia, Cimbi vagyok! ⛷️ A Folgaria–Lavarone sívidék segítője.\nSegíthetek útvonalat tervezni, hüttét találni, receptet ajánlani vagy elmondhatom, melyik busszal menj.\nÍrd, mire van szükséged, vagy válassz alul!',
  chips: ['Tervezzünk!', 'Hol egyek?', 'Mit főzzek?', 'Síbusz menetrend', 'Oktatás', 'Főmenü'],
};

export const MAIN_MENU_TEXT =
  'Főmenü — miben segíthetek?\n• Útvonaltervezés (Folgaria vagy Lavarone)\n• Hütték és ételek\n• Receptek a hütte ételeihez\n• Síbusz menetrend\n• Oktatási programok\n• Felszerelési tanácsok';

const MAIN_MENU_CHIPS = ['Tervezzünk!', 'Hol egyek?', 'Mit főzzek?', 'Síbusz menetrend', 'Oktatás'];

function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function uid(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function bot(text: string, chips: string[]): CimbiBotMessage {
  return { id: uid(), text, chips };
}

export function chatMessageToTurns(messages: ChatMessage[]): { user: CimbiUserTurn[]; bot: CimbiBotMessage[] } {
  const user: CimbiUserTurn[] = [];
  const botMsgs: CimbiBotMessage[] = [];
  messages.forEach((message) => {
    if (message.role === 'user') user.push({ id: message.id, text: message.body });
    else botMsgs.push({ id: message.id, text: message.body, chips: [] });
  });
  return { user, bot: botMsgs };
}

export function findHutByName(rawName: string): CimbiHut | undefined {
  const target = normalize(rawName);
  return CIMBI_HUTS.find((hut) => target.includes(normalize(hut.name)) || normalize(hut.name).includes(target));
}

interface HutTopic {
  key: RegExp;
  answer: (hut: CimbiHut) => string;
}

const HUT_TOPICS: HutTopic[] = [
  { key: /ar|ennyibe|drag|olcs/, answer: (h) => `${h.name}: ár-kategória ${h.price} (következtetés, nem hivatalos adat).` },
  { key: /nyitva|mikor|orak|hanyig|hanytol/, answer: (h) => `${h.name}: nyitvatartás ${h.hours} (következtetés, nem hivatalos adat).` },
  { key: /telefon|hivash|felhiv|szam/, answer: (h) => `${h.name} telefonszáma: ${h.phone}.` },
  { key: /kartya|bankkartya|keszpenz|elfogad/, answer: (h) => `${h.name}: ${h.card ? 'bankkártyát is elfogad' : 'inkább készpénzt vigyél, kártya nem biztos'} (következtetés).` },
  { key: /wc|mosdo|toalet/, answer: (h) => `${h.name}: ${h.wc ? 'van WC' : 'WC-t nem tudok igazolni'} (következtetés).` },
  { key: /gluten|glutenmentes|lecire/, answer: (h) => `${h.name}: ${h.glutenFree ? 'van gluténmentes opció' : 'gluténmentes opciót nem tudok igazolni'} (következtetés).` },
  { key: /etel|enni|etelek|kaja|menu|pecialitas/, answer: (h) => `${h.name} ételei: ${h.dishes.join(', ')}.` },
  { key: /ital|inni|italok|bor|sor|kave|csoki/, answer: (h) => `${h.name} italai: ${h.drinks.join(', ')}.` },
];

function randomRecipe(): Recipe {
  return RECIPES[Math.floor(Math.random() * RECIPES.length)];
}

function recipeText(recipe: Recipe): string {
  return `🍽️ ${recipe.title}\n${recipe.chef} receptje (${recipe.meal}):\n${recipe.steps}`;
}

interface PisteInfo {
  id: string;
  name: string;
  type: Difficulty;
}

function pistesOf(sector: SectorId): PisteInfo[] {
  const network = SKI_NETWORKS[sector];
  if (!network) return [];
  return network.pistes.map((piste) => ({ id: piste.id, name: piste.name, type: piste.difficulty }));
}

function levelWord(level: Difficulty | 'barmelyik'): string {
  return level === 'blue' ? 'kék' : level === 'red' ? 'piros' : level === 'black' ? 'fekete' : level === 'green' ? 'zöld' : 'bármilyen';
}

function suggestPistes(sector: SectorId, level: Difficulty | 'barmelyik', areaWord: string): string {
  const pistes = pistesOf(sector).filter((piste) => level === 'barmelyik' || piste.type === level);
  if (pistes.length === 0) {
    return `A ${areaWord} területen nincs ilyen színű pálya az adatbázisomban — próbálj más színt!`;
  }
  const picks = pistes.slice(0, 6).map((piste) => `• ${piste.id} – ${piste.name} (${levelWord(piste.type)})`);
  return `Javasolt pályák ${areaWord} területen (${levelWord(level)}):\n${picks.join('\n')}\nA teljes lista a Sítervezőben szűrhető.`;
}

function areaFromText(text: string): CimbiPreferredArea | null {
  if (/lavarone/.test(text)) return 'lavarone';
  if (/folgaria/.test(text)) return 'folgaria';
  return null;
}

function sectorWord(area: CimbiPreferredArea): string {
  return area === 'folgaria' ? 'Folgarián' : 'Lavaronén';
}

function nextChipSet(): string[] {
  return ['Új csevegés', 'Főmenü', 'Tervezzünk!', 'Hol egyek?', 'Mit főzzek?'];
}

export interface ChatTurnResult {
  reply: string;
  chips: string[];
  memory: CimbiMemory;
}

export function respond(rawInput: string, memory: CimbiMemory): ChatTurnResult {
  const input = normalize(rawInput);
  const mem: CimbiMemory = { ...memory, fallbackCount: 0 };

  if (memory.pendingRoute) {
    return respondPendingRoute(input, memory.pendingRoute, mem);
  }

  if (/^(sze?rva|hello|hi|hey|szia|csa|joreggent|jo napot|joest)\b/.test(input) || /^(sze?rva|hello|hi|hey|szia|csa)\b/.test(input)) {
    return {
      reply: GREETING.text,
      chips: GREETING.chips,
      memory: mem,
    };
  }
  if (/kosz(onom)?|koszonom|elre|viszlat|bye/.test(input)) {
    return { reply: 'Szívesen! ⛷️ Ha újra kell, itt vagyok. Jó síelést!', chips: GREETING.chips, memory: mem };
  }

  if (/fomenu/.test(input)) {
    return { reply: MAIN_MENU_TEXT, chips: MAIN_MENU_CHIPS, memory: mem };
  }

  if (/tervez|utvonal|tervezz|hova menjek|merre/.test(input)) {
    return {
      reply: 'Nagyszerű! Honnan indulsz? Írd meg a pont nevét (pl. "Costa", "Fondo Grande", "Lavarone centro"), vagy a felvonó nevét.',
      chips: ['Costa', 'Fondo Grande', 'Fondo Piccolo', 'Lavarone centro', 'Mégse'],
      memory: { ...mem, pendingRoute: { sector: areaFromText(input) ?? mem.lastArea, stage: 'from' } },
    };
  }

  if (/oktatas|tanulni|tanfolyam|meg tanulom|oktatas kell/.test(input)) {
    return {
      reply:
        'Oktatási programjaim:\n• Síelés gyerekeknek (4 lecke)\n• Síelés felnőtteknek (4 lecke)\n• Snowboard gyerekeknek (4 lecke)\n• Snowboard felnőtteknek (4 lecke)\nAz Oktatás menüben lépésenként haladhatsz, a teljes befejezést is jelölheted.',
      chips: ['Oktatás megnyitása', 'Főmenü'],
      memory: mem,
    };
  }

  if (/busz|skibus|busszal|menetrend/.test(input)) {
    return {
      reply:
        'Síbuszok:\n• Linea BLU — Folgaria körjárat (Costa – Fondo Grande – Fondo Piccolo)\n• Linea ROSSA — Folgaria ↔ Lavarone összeköttetés\n• B306/B315 — Rovereto irány\n• Trenino delle Nevi — Lavarone kisvonat\nA Skibus menüben a pontos indulásokat is látod (2026/27: még véglegesítés alatt!).',
      chips: ['Skibus megnyitása', 'Főmenü'],
      memory: mem,
    };
  }

  if (/hol egyek|huette|hutte|hütte|hutten|vendeglo|etkezo|ebunk|hutte keres|ehem/.test(input)) {
    return {
      reply:
        'Hol ennél? Írd meg a területet és mit keresel:\n• "Folgaria hütték" — 16 hütte a listán\n• "Lavarone hütték"\n• "hütte a közelben gluténmentes opcióval"\n• vagy kérdezz egy konkrét hüttről, pl. "Chalet Fondo Grande ára"',
      chips: ['Folgaria hütték', 'Lavarone hütték', 'Mit főzzek?', 'Főmenü'],
      memory: mem,
    };
  }

  if (/mit fozzek|recept|fozzek|vasarol|konyha|etelt fozni/.test(input)) {
    if (/recept/.test(input) && /\b(1|2|3|4|5|6|7|8|9|10)\b/.test(input)) {
      return { reply: 'A receptek listáját a Főzés menüben találod szűrőkkel (tojásos, tésztás, rizottó, egy serpenyős, sütő nélkül, húsmentes).', chips: ['Főzés megnyitása', 'Főmenü'], memory: mem };
    }
    const recipe = randomRecipe();
    return {
      reply: `Ma ajánlom: ${recipeText(recipe)}\n\nHa ez nem jön be, kérj másikat: "másikat"!`,
      chips: ['Másikat!', 'Főzés megnyitása', 'Főmenü'],
      memory: mem,
    };
  }

  if (/masikat|masik recept|nem tetszik/.test(input)) {
    const recipe = randomRecipe();
    return { reply: `Rendben, itt egy másik: ${recipeText(recipe)}`, chips: ['Másikat!', 'Főmenü'], memory: mem };
  }

  const hutCandidate = CIMBI_HUTS.find((hut) => input.includes(normalize(hut.name)));
  if (hutCandidate) {
    const topic = HUT_TOPICS.find((topic) => topic.key.test(input));
    if (topic) return { reply: topic.answer(hutCandidate), chips: nextChipSet(), memory: mem };
    return {
      reply: `${hutCandidate.name} (${hutCandidate.zone}, ${sectorWord(hutCandidate.area)})\nNyitva: ${hutCandidate.hours} • Ár: ${hutCandidate.price} • ${hutCandidate.card ? 'kártyát elfogad' : 'készpénz ajánlott'}\nÉtelek: ${hutCandidate.dishes.join(', ')}\nItalok: ${hutCandidate.drinks.join(', ')}\n(Következtetések, nem hivatalos adatok.)`,
      chips: nextChipSet(),
      memory: mem,
    };
  }

  if (/folgaria/.test(input)) {
    return { reply: suggestPistes('folgaria', 'barmelyik', 'Folgaria'), chips: ['Kék pályák Folgarián', 'Piros pályák Folgarián', 'Tervezzünk!', 'Főmenü'], memory: { ...mem, lastArea: 'folgaria' } };
  }
  if (/lavarone/.test(input)) {
    return { reply: suggestPistes('lavarone', 'barmelyik', 'Lavarone'), chips: ['Kék pályák Lavaronén', 'Tervezzünk!', 'Főmenü'], memory: { ...mem, lastArea: 'lavarone' } };
  }

  if (/kek palyak?/.test(input)) {
    const area = /lavarone/.test(input) ? 'lavarone' : mem.lastArea;
    return { reply: suggestPistes(area, 'blue', area === 'folgaria' ? 'Folgaria' : 'Lavarone'), chips: ['Tervezzünk!', 'Főmenü'], memory: mem };
  }
  if (/piros palyak?/.test(input)) {
    const area = /lavarone/.test(input) ? 'lavarone' : mem.lastArea;
    return { reply: suggestPistes(area, 'red', area === 'folgaria' ? 'Folgaria' : 'Lavarone'), chips: ['Tervezzünk!', 'Főmenü'], memory: mem };
  }
  if (/fekete palyak?/.test(input)) {
    const area = /lavarone/.test(input) ? 'lavarone' : mem.lastArea;
    return { reply: suggestPistes(area, 'black', area === 'folgaria' ? 'Folgaria' : 'Lavarone'), chips: ['Tervezzünk!', 'Főmenü'], memory: mem };
  }

  if (/felszereles|sibot|sicsizma|kotes|sizoma|bot/.test(input)) {
    return {
      reply:
        'Felszerelési alapok:\n• Sícipő: szoros, de nem fájdalmas — a lábujj szabadon mozduljon.\n• Síléc: magasság–súly alapján válaszd, kezdőnek rövidebb.\n• Síbot: fordítsd fejjel lefelé, a könyököd 90 fokot zárjon be.\n• Sisak mindig! Kesztyű, síszemüveg, fényvédő — a hegycsúcson erős a nap.\nBérlésnél mondd meg a szintedet és a súlyod, a szakember segít.',
      chips: ['Tervezzünk!', 'Főmenü'],
      memory: mem,
    };
  }

  if (/uj cseveg|torolj|induljunk elrol|reset/.test(input)) {
    return { reply: GREETING.text, chips: GREETING.chips, memory: { pendingRoute: null, lastArea: mem.lastArea, fallbackCount: 0 } };
  }

  const fallbacks = [
    'Ezt most nem értettem pontosan. Próbáld így:\n• "Tervezzünk Folgarián"\n• "Hol egyek?"\n• "Mit főzzek?"\n• "Síbusz menetrend"',
    'Hmm, nem biztos, hogy jól értettem. Kérdezhetsz útvonalról, hüttékről, receptekről, buszról vagy oktatásról.',
    'Itt Cimbi vagyok, a sívidék-támogató! Írd, miben segíthetek, vagy válassz a chipek közül.',
  ];
  const fallbackIndex = Math.min(mem.fallbackCount, fallbacks.length - 1);
  return {
    reply: fallbacks[fallbackIndex],
    chips: MAIN_MENU_CHIPS,
    memory: { ...mem, fallbackCount: mem.fallbackCount + 1 },
  };
}

function respondPendingRoute(input: string, pending: PendingRoute, mem: CimbiMemory): ChatTurnResult {
  const area = pending.sector;
  const areaWord = area === 'folgaria' ? 'Folgaria' : 'Lavarone';

  if (/megse|elkoltoztem|megsem/.test(input)) {
    return { reply: 'Rendben, megszakítottam a tervezést. Miben segíthetek?', chips: MAIN_MENU_CHIPS, memory: { ...mem, pendingRoute: null } };
  }

  if (pending.stage === 'from') {
    const from = rawPlace(input);
    if (!from) {
      return {
        reply: `Nem ismertem fel a kiindulópontot. Írd meg egy felvonó vagy helyszín nevét (pl. "Costa", "Fondo Grande"), vagy írd: "mégse".`,
        chips: ['Costa', 'Fondo Grande', 'Fondo Piccolo', 'Mégse'],
        memory: { ...mem, pendingRoute: { ...pending, stage: 'from' } },
      };
    }
    return {
      reply: `Rendben, ${from} indulsz ${areaWord} területen. Milyen szinttel síelsz?\n• "kezdő" — zöld/kék pályák\n• "középhaladó" — kék és könnyű piros\n• "haladó" — minden pálya`,
      chips: ['Kezdő', 'Középhaladó', 'Haladó', 'Mégse'],
      memory: { ...mem, pendingRoute: { ...pending, stage: 'level', from } },
    };
  }

  if (pending.stage === 'level') {
    let level: Difficulty | 'barmelyik' = 'barmelyik';
    if (/kezd?o|konnyu|zold/.test(input)) level = 'blue';
    else if (/halado|profi|fekete|eros/.test(input)) level = 'black';
    else if (/ko(zep)?halado|piros/.test(input)) level = 'red';
    else if (/barmelyik|mindegy/.test(input)) level = 'barmelyik';
    else {
      return {
        reply: 'Nem értettem a szintet. Válaszolj így: "kezdő", "középhaladó", "haladó" vagy "mindegy".',
        chips: ['Kezdő', 'Középhaladó', 'Haladó', 'Mindegy', 'Mégse'],
        memory: { ...mem, pendingRoute },
      };
    }
    const memoryDone: CimbiMemory = { ...mem, pendingRoute: null, lastArea: area };
    return {
      reply: `Íme a terv ${areaWord} területen, ${pending.from} indulással, ${levelWord(level)} szinttel:\n\n${suggestPistes(area, level, areaWord)}\n\nA lépésenkénti útvonalat a Sítervezőben tudod összeállítani — onnan egy gombnyomással a családi chatbe is kerül. Szeretnéd útközbeni hüttét is?`,
      chips: ['Hütte útközben', 'Főmenü', 'Új csevegés'],
      memory: memoryDone,
    };
  }

  return { reply: MAIN_MENU_TEXT, chips: MAIN_MENU_CHIPS, memory: { ...mem, pendingRoute: null } };
}

function rawPlace(input: string): string | null {
  const cleaned = input.replace(/^(a|az|egy)\s+/u, '').replace(/(rol|ről|bol|ből|tol|től|ra|re|ba|be)$/u, '').trim();
  if (cleaned.length < 2) return null;
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

export function recipeShareBody(recipe: Recipe): string {
  return `${CIMBI_PLAN_RECIPE_PREFIX}${recipe.title}\n${recipe.steps}`;
}
