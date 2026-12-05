export interface Recipe {
  id: number;
  meal: 'Reggeli' | 'Ebéd' | 'Vacsora';
  chef: string;
  title: string;
  steps: string;
}

export const RECIPES: Recipe[] = [
  {
    id: 1,
    meal: 'Reggeli',
    chef: 'Massimo Bottura',
    title: 'Parmezánkrémes pirítós fekete borssal',
    steps: 'Készíts sűrű mártást reszelt Parmigiano Reggianóból és meleg alapléből vagy tejből. Kend ropogós pirítósra, és szórj rá durvára tört fekete borsot.',
  },
  {
    id: 2,
    meal: 'Reggeli',
    chef: 'Gennaro Contaldo',
    title: 'Uova in Purgatorio (Tojás paradicsomszószban)',
    steps: 'Serpenyőben fokhagymás, bazsalikomos hámozott paradicsomot főzz sűrűre olívaolajon. Készíts mélyedéseket, üss bele 4 egész tojást, sózd, borsozd, és fedő alatt párold, amíg a fehérje megszilárdul, a sárgája pedig folyós marad.',
  },
  {
    id: 3,
    meal: 'Reggeli',
    chef: 'Gabriele Bonci',
    title: 'Rozmaringos-burgonyás focaccia',
    steps: 'Lágy élesztős tésztát nyomkodj tepsibe, fektess rá hajszálvékonyra szeletelt nyers burgonyakarikákat. Locsold meg olívaolajjal, szórd meg rozmaringgal és durva sóval, majd 220 °C-on süsd 20-25 percig.',
  },
  {
    id: 4,
    meal: 'Ebéd',
    chef: 'Massimo Bottura',
    title: 'Cacio e Pepe (Sajtos-borsos spagetti)',
    steps: 'Piríts durvára tört fekete borsot száraz serpenyőben, önts rá egy merőkanálnyi sós tésztafőző vizet. Tedd bele a félkész spagettit, és a tűzről levéve, rázogatva keverd krémesre finomra reszelt Pecorino Romano sajttal.',
  },
  {
    id: 5,
    meal: 'Ebéd',
    chef: 'Gualtiero Marchesi',
    title: 'Sáfrányos rizottó (Risotto alla Milanese)',
    steps: 'Vajon párolj üvegesre hagymát, pirítsd meg rajta a Carnaroli rizst, öntsd fel száraz fehérborral. Fokozatosan adagolj hozzá forró húslevest sáfrányszálakkal, majd hideg vajjal és parmezánnal krémesítsd.',
  },
  {
    id: 6,
    meal: 'Ebéd',
    chef: 'Antonino Cannavacciuolo',
    title: 'Spaghetti alla Nerano (Cukkinis spagetti)',
    steps: 'Vékonyra karikázott cukkinit süss aranybarnára bő olajban, itasd le. A kifőtt spagettit forgasd össze a cukkinivel, kevés tésztafőző vízzel, vajjal, bazsalikommal és bőséges reszelt provolone vagy parmezán sajttal.',
  },
  {
    id: 7,
    meal: 'Ebéd',
    chef: 'Alessandro Borghese',
    title: 'Spaghetti alla Carbonara',
    steps: 'Piríts ropogósra kockázott guancialét zsiradék nélkül. Keverj össze 4 tojássárgáját, 1 egész tojást, sok reszelt Pecorino Romanót és fekete borsot. A forró tésztát a tűzről lehúzva keverd össze a szalonnával, kevés főzővízzel és a tojásos krémmel.',
  },
  {
    id: 8,
    meal: 'Ebéd',
    chef: 'Gennaro Contaldo',
    title: 'Penne al pesto',
    steps: 'Turmixolj vagy mozsárban törj össze friss bazsalikomot, fokhagymát, fenyőmagot, parmezánt, pecorinót és olívaolajat. Forgasd össze a kifőtt pennével és egy kevés tésztafőző vízzel.',
  },
  {
    id: 9,
    meal: 'Vacsora',
    chef: 'Dario Cecchini',
    title: 'Bistecca alla Fiorentina',
    steps: 'A szobahőmérsékletű, 3-4 cm vastag T-bone steaket fűszerezés nélkül dobd forró faszénre vagy öntöttvas serpenyőbe. Süsd oldalanként 4-5 percig, majd állítsd a csontra 5 percre. Pihentetés után szeleteld, sózd, borsozd és locsold meg olívaolajjal.',
  },
  {
    id: 10,
    meal: 'Vacsora',
    chef: 'Massimo Spigaroli',
    title: 'Római zsályás-sonkás borjúszelet (Saltimbocca alla Romana)',
    steps: 'Vékony borjúszeletekre fektess egy-egy szelet pármai sonkát és egy zsályalevelet, tűzd össze fogpiszkálóval. Lisztezett oldalukkal lefelé süsd meg vajon oldalanként 2 percig, majd önts alá száraz fehérbort, és forrald be a mártást.',
  },
  {
    id: 11,
    meal: 'Vacsora',
    chef: 'Valeria Piccini',
    title: 'Citromos-rozmaringos sertésszűz',
    steps: 'A sertésszűzérméket kérgesítsd meg olívaolajon friss rozmaringgal és fokhagymával, öntsd fel fehérborral és citromlével, majd fedő alatt párold puhára 10 perc alatt.',
  },
  {
    id: 12,
    meal: 'Vacsora',
    chef: 'Norbert Niederkofler',
    title: 'Hegyi sajtos-burgonyás serpenyős egytálétel',
    steps: 'Szeletelt főtt burgonyát piríts meg vajon és hagymán, majd a végén szórj rá karakteres hegyi sajtot (pl. fontina vagy parmezán), és fedő alatt olvaszd rá.',
  },
];

export const CIMBI_PLAN_TAG = 'Cimbivel tervezve:';
