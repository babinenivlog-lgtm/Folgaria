export type CimbiArea = 'folgaria' | 'lavarone';

export interface CimbiHut {
  id: string;
  name: string;
  area: CimbiArea;
  zone: string;
  hours: string;
  price: string;
  phone: string;
  card: boolean;
  wc: boolean;
  glutenFree: boolean;
  dishes: string[];
  drinks: string[];
  approx: boolean;
}

export const CIMBI_HUTS: CimbiHut[] = [
  { id: 'h1', name: 'Chalet Fondo Grande', area: 'folgaria', zone: 'Fondo Grande', hours: '8:30–16:30', price: '€€', phone: '+39 0464 721 133', card: true, wc: true, glutenFree: true, dishes: ['Kántáli tál', 'Gombócleves', 'Almás rétes'], drinks: ['Házi bor', 'Forró csoki'], approx: true },
  { id: 'h2', name: "Rifugio Stella d'Italia", area: 'folgaria', zone: "Stella d'Italia", hours: '9:00–16:00', price: '€€', phone: '+39 0464 720 112', card: true, wc: true, glutenFree: false, dishes: ['Polenta gombával', 'Speck-sajt tál'], drinks: ['Trentino vörösbor'], approx: true },
  { id: 'h3', name: 'Rifugio Lavia', area: 'folgaria', zone: 'Martinella', hours: '9:00–16:30', price: '€€', phone: '+39 0464 780 245', card: true, wc: true, glutenFree: true, dishes: ['Tagliatelle vadhússal', 'Gegrillelt pisztráng'], drinks: ['Mulatós forró bor'], approx: true },
  { id: 'h4', name: 'Baita Segheria', area: 'folgaria', zone: 'Martinella', hours: '8:30–16:00', price: '€', phone: '+39 0464 780 118', card: false, wc: true, glutenFree: false, dishes: ['Rántott sajt', 'Kolbászcsipegetés'], drinks: ['Draught sör'], approx: true },
  { id: 'h5', name: 'Malga Costa', area: 'folgaria', zone: 'Costa', hours: '9:00–17:00', price: '€', phone: '+39 0464 721 005', card: true, wc: true, glutenFree: false, dishes: ['Házi szalámi', 'Sajttál', 'Panna cottás desszert'], drinks: ['Almalé', 'Kávé'], approx: true },
  { id: 'h6', name: 'Baita Ortesino', area: 'folgaria', zone: 'Ortesino', hours: '9:00–16:00', price: '€€', phone: '+39 0464 722 331', card: true, wc: true, glutenFree: true, dishes: ['Gnocchi gorgonzolával', 'Borjúszelet'], drinks: ['Grappa'], approx: true },
  { id: 'h7', name: 'Rifugio Passo Coe', area: 'folgaria', zone: 'Passo Coe', hours: '9:30–16:00', price: '€€', phone: '+39 0464 785 090', card: false, wc: true, glutenFree: true, dishes: ['Gersztottó', 'Fűszeres leves'], drinks: ['Gyöngyvizes limonádé'], approx: true },
  { id: 'h8', name: 'Baita Plaut', area: 'folgaria', zone: 'Plaut', hours: '9:00–15:30', price: '€', phone: '+39 0464 783 442', card: false, wc: true, glutenFree: false, dishes: ['Pizza szelet', 'Sonkasaláta'], drinks: ['Házi szörp'], approx: true },
  { id: 'h9', name: 'Malga Termental', area: 'folgaria', zone: 'Termental', hours: '9:30–15:30', price: '€€', phone: '+39 0464 783 112', card: true, wc: true, glutenFree: true, dishes: ['Sertéscsülök', 'Káposztás egytál'], drinks: ['Házi must'], approx: true },
  { id: 'h10', name: "Chalet Costa d'Agra", area: 'folgaria', zone: "Costa d'Agra", hours: '9:00–16:00', price: '€', phone: '+39 0464 784 220', card: true, wc: true, glutenFree: false, dishes: ['Strangolapreti', 'Sült krumpli'], drinks: ['Forró csoki'], approx: true },
  { id: 'h11', name: 'Malga Laghetto', area: 'lavarone', zone: 'Laghetto', hours: '9:00–16:00', price: '€€', phone: '+39 0464 760 155', card: true, wc: true, glutenFree: true, dishes: ['Canederli', 'Gegrillelt sertés'], drinks: ['Házi bor'], approx: true },
  { id: 'h12', name: 'Rifugio Lago di Lavarone', area: 'lavarone', zone: 'Lago', hours: '9:00–17:00', price: '€€', phone: '+39 0464 761 220', card: true, wc: true, glutenFree: true, dishes: ['Trofie pestóval', 'Túrósfácska'], drinks: ['Citromos tea'], approx: true },
  { id: 'h13', name: 'Rifugio Forte Cherle', area: 'lavarone', zone: 'Forte Cherle', hours: '10:00–16:00', price: '€', phone: '+39 0464 762 050', card: false, wc: true, glutenFree: false, dishes: ['Szeletelt sonka', 'Leves'], drinks: ['Forró csoki'], approx: true },
  { id: 'h14', name: 'Chalet Cisk', area: 'lavarone', zone: 'Cisk', hours: '9:00–16:00', price: '€€', phone: '+39 0464 763 108', card: true, wc: true, glutenFree: true, dishes: ['Polenta szalonnával', 'Gombóc'], drinks: ['Kávé'], approx: true },
  { id: 'h15', name: 'Baita Rivetta', area: 'lavarone', zone: 'Rivetta', hours: '9:00–15:30', price: '€', phone: '+39 0464 764 071', card: false, wc: true, glutenFree: false, dishes: ['Panini', 'Sült gesztenye'], drinks: ['Almalé'], approx: true },
  { id: 'h16', name: 'Chalet Vezzena', area: 'lavarone', zone: 'Vezzena', hours: '9:00–16:30', price: '€€', phone: '+39 0464 765 330', card: true, wc: true, glutenFree: true, dishes: ['Vezzena sajtos tészta', 'Sült sajt'], drinks: ['Vezzena bor'], approx: true },
];

export interface BusLine {
  line: string;
  desc: string;
  rows: string[];
}

export const BUS_LINES: BusLine[] = [
  { line: 'Linea BLU', desc: 'Folgaria körjárat: Costa – Fondo Grande – Fondo Piccolo – Costa', rows: ['Costa 8:10 → Fondo Grande 8:25', 'Fondo Grande 9:40 → Fondo Piccolo 9:50', 'Fondo Piccolo 14:20 → Costa 14:40', 'Costa 16:30 → Fondo Grande 16:45'] },
  { line: 'Linea ROSSA', desc: 'Folgaria – Lavarone összeköttetés (Serrada – Lavarone – Chicco)', rows: ['Costa 8:40 → Lavarone 9:05', 'Lavarone 12:10 → Serrada 12:35', 'Lavarone 16:50 → Costa 17:15'] },
  { line: 'B306 / B315', desc: 'Vallagarina irány: Rovereto – Folgaria (télen korlátozott)', rows: ['Rovereto 7:30 → Costa 8:20', 'Costa 17:40 → Rovereto 18:30'] },
  { line: 'Trenino delle Nevi', desc: 'Lavarone kisvonat: Lago – Centro – Belvedere (foglalás a helyszínen)', rows: ['Lago 9:00, 10:30, 13:00, 15:00', 'Centro 9:20, 10:50, 13:20, 15:20'] },
];

export const BUS_NOTICE =
  'A 2026/27-es téli menetrend még véglegesítés alatt van — indulás előtt mindig ellenőrizd a helyszíni táblát vagy a szállásadódat!';

export interface EducationSection {
  h: string;
  t: string;
}

export interface EducationModule {
  id: string;
  title: string;
  sections: EducationSection[];
}

export interface EducationProgram {
  id: string;
  title: string;
  subtitle: string;
  modules: EducationModule[];
}

export const EDUCATION_PROGRAMS: EducationProgram[] = [
  {
    id: 'ski-kid',
    title: 'Síelés gyerekeknek',
    subtitle: '4 leckés program 4–12 éves korig',
    modules: [
      { id: 'ski-kid-1', title: '1. Ismerkedés a felszereléssel', sections: [{ h: 'A sípcsizma és a síléc', t: 'Állj kényelmesen, a lécs hegye ne lógjon túl. Gyakorold a léccel lépkedést és a "rákászát" sínen kívül.' }, { h: 'Első csúszás', t: 'Enyhén lejtő kez láncon: csússz egyenesen, kartartással, majd állj meg térddel is.' }] },
      { id: 'ski-kid-2', title: '2. Hóplakk és fékezés', sections: [{ h: 'Hóplakk (plögen)', t: 'Léctetejét zárd V-alakzatba, térdei behajlítva. Állj meg 3 méteren belül.' }, { h: 'Felállás esés után', t: 'Lécek a hegy felé, térdek a lécek fölé — toljátok meg kézzel a testet.' }] },
      { id: 'ski-kid-3', title: '3. Kék pályák', sections: [{ h: 'Átterelő kanyarok', t: 'Kicsi íveket vágtok kék pályán: a felső léccel indítsd a fordulatot.' }, { h: 'Felvonó használat', t: 'Ülj a tárcsára, karok a korláton, a végén aktívan állj fel és csússz el.' }] },
      { id: 'ski-kid-4', title: '4. Önálló pálya', sections: [{ h: 'Folyamatos kanyarok', t: 'Kék pályán 10 egymást követő kanyar szünet nélkül — a cél a ritmus.' }, { h: 'Pályatörvények', t: 'Fentről lefelé mindenki előttetek van: húgyszeretet és figyelem!' }] },
    ],
  },
  {
    id: 'ski-adult',
    title: 'Síelés felnőtteknek',
    subtitle: '4 leckés program kezdő és újrakezdő felnőtteknek',
    modules: [
      { id: 'ski-adult-1', title: '1. Alapok és bizalom', sections: [{ h: 'Egyensúly', t: 'Térd, csipő, boka rugózása helyben, majd lassú lecsúszáson. A test maradjon a lécek fölött.' }, { h: 'Féktervezés', t: 'Hóplakk helyett elsőre "lecsúszás-állás": az élbe állás lassít.' }] },
      { id: 'ski-adult-2', title: '2. Élfordulat', sections: [{ h: 'Az élre állás', t: 'A térd befelé fordítása elindítja a kanyart. A váll maradjon a lécek irányában.' }, { h: 'Kanyarváltás', t: 'Az alsó láb "elengedése" indítja az új kanyart — gyakorold 8-as vonalon.' }] },
      { id: 'ski-adult-3', title: '3. Kék és könnyű piros', sections: [{ h: 'Ívyszélesség', t: 'Kék pályán hosszú ívek, piros közepesek. A sebességet az ív irányítja.' }, { h: 'Süppedt hó', t: 'Visszahúzott testtartás, korábbi élkezdés — ne siess a kanyarba.' }] },
      { id: 'ski-adult-4', title: '4. Stílus és magabiztosság', sections: [{ h: 'Pályafigyelés', t: 'Tervezd meg a sort: honnan, hová, hol fékezel — before launch.' }, { h: 'Önértékelés', t: 'Videózd magad telefonnal: az elején látod, hol fordul elő a hiba.' }] },
    ],
  },
  {
    id: 'snow-kid',
    title: 'Snowboard gyerekeknek',
    subtitle: '4 leckés program 6–14 éves korig',
    modules: [
      { id: 'snow-kid-1', title: '1. Az első csúszás', sections: [{ h: 'Egy lábon', t: 'Egy lábbal csússz a lejtőn — így tanulod az irányt és az egyensúlyt.' }, { h: 'Két lábon', t: 'Kötözd be a második lábat: lapos deszkával csússz, térdek rugózva.' }] },
      { id: 'snow-kid-2', title: '2. Szélfogás és fék', sections: [{ h: 'Szélcsapás', t: 'A hát- és lábélre állás fékez — gyakorold mindkét irányban.' }, { h: 'Felállás', t: 'Hátulról indulva tengelyt fordulj, tenyértolással jöjj fel.' }] },
      { id: 'snow-kid-3', title: '3. Kanyarok', sections: [{ h: 'Falvra', t: 'A váll forgatása a lejtő felé indítja a kanyart — kis ívekkel kezdd.' }, { h: 'Lejtőn le', t: 'Kék pályán szép lassú S-vonalak, a deszka laposan csússzon.' }] },
      { id: 'snow-kid-4', title: '4. Parki alapismeret', sections: [{ h: 'Kis bucka', t: 'Kis homlokon pre-Alapállás: térdeket behúzva, enyhe ollózás.' }, { h: 'Biztonság', t: 'A lesiklás előtt mindig nézz hátra — a parkban csak sorban!' }] },
    ],
  },
  {
    id: 'snow-adult',
    title: 'Snowboard felnőtteknek',
    subtitle: '4 leckés program kezdő felnőtteknek',
    modules: [
      { id: 'snow-adult-1', title: '1. Oldalcsúszás', sections: [{ h: 'Oldalcsúszás', t: 'A deszka élét beásva kontrolláltan csússz le a lejtőn, mindkét élen.' }, { h: 'Lejtőn megállás', t: 'Az él nyomásával állj meg — a felső test maradjon nyugodt.' }] },
      { id: 'snow-adult-2', title: '2. Első kanyarok', sections: [{ h: 'Hátsó él → lejtő', t: 'A hátélről a lapos deszkára engedve indíts kanyart a lejtőre.' }, { h: 'Első S-ívek', t: 'Összefüggő kétirányú kanyarok lassú pályán.' }] },
      { id: 'snow-adult-3', title: '3. Ritmikus ívek', sections: [{ h: 'Súlyáthelyezés', t: 'A lábujjak felé nyomva fordulj a lejtő felé — a térdek vezetnek.' }, { h: 'Sebességtartás', t: 'Egyenletes tempó kék pályán, a deszka lapos csúszása.' }] },
      { id: 'snow-adult-4', title: '4. Könnyű piros', sections: [{ h: 'Élkontroll', t: 'Süppedt hóban korábban kezdj kanyart, maradj a deszka fölött.' }, { h: 'Bukáskezelés', t: 'Tanuld meg biztonságosan esni: karok be, alkarra gurulás.' }] },
    ],
  },
];
