import type { SkillLevel } from '@/lib/routeCalculator';
import type { SectorId } from '@/data/skiArea';

export interface Recipe {
  id: number;
  meal: 'Reggeli' | 'Ebéd' | 'Vacsora';
  chef: string;
  title: string;
  steps: string;
}

export const RECIPES: Recipe[] = [
  { id: 1, meal: 'Reggeli', chef: 'Massimo Bottura', title: 'Parmezánkrémes pirítós fekete borssal', steps: 'Készíts sűrű mártást reszelt Parmigiano Reggianóból és meleg alapléből vagy tejből. Kend ropogós pirítósra, és szórj rá durvára tört fekete borsot.' },
  { id: 2, meal: 'Reggeli', chef: 'Gennaro Contaldo', title: 'Uova in Purgatorio (Tojás paradicsomszószban)', steps: 'Serpenyőben fokhagymás, bazsalikomos hámozott paradicsomot főzz sűrűre olívaolajon. Készíts mélyedéseket, üss bele 4 egész tojást, sózd, borsozd, és fedő alatt párold, amíg a fehérje megszilárdul, a sárgája pedig folyós marad.' },
  { id: 3, meal: 'Reggeli', chef: 'Gabriele Bonci', title: 'Rozmaringos-burgonyás focaccia', steps: 'Lágy élesztős tésztát nyomkodj tepsibe, fektess rá hajszálvékonyra szeletelt nyers burgonyakarikákat. Locsold meg olívaolajjal, szórd meg rozmaringgal és durva sóval, majd 220 °C-on süsd 20-25 percig.' },
  { id: 4, meal: 'Reggeli', chef: 'Massimo Spigaroli', title: 'Ricottás-mézes gyümölcstál', steps: 'Friss ricottát keverj egy kevés mézzel, kend pirított kenyérre vagy tálra, díszítsd idény gyümölcsökkel és friss bazsalikommal.' },
  { id: 5, meal: 'Reggeli', chef: 'Antonino Cannavacciuolo', title: 'Tojásos avokádós pirítós', steps: 'Teljes kiőrlésű pirítósra kend zúzott avokádót citromlével, tegyél rá poáchírt tojást, szórd chilivel és újhagymával.' },
  { id: 6, meal: 'Reggeli', chef: 'Carlo Cracco', title: 'Szószos tojásos croque', steps: 'Két szelet kenyér közé sonkát és gruyère-t téve süss vajon ropogósra, tetejére forró mornay-szósz és tükörtojás.' },
  { id: 7, meal: 'Ebéd', chef: 'Massimo Bottura', title: 'Cacio e Pepe (Sajtos-borsos spagetti)', steps: 'Piríts durvára tört fekete borsot száraz serpenyőben, önts rá egy merőkanálnyi sós tésztafőző vizet. Tedd bele a félkész spagettit, és a tűzről levéve, rázogatva keverd krémesre finomra reszelt Pecorino Romano sajttal.' },
  { id: 8, meal: 'Ebéd', chef: 'Gualtiero Marchesi', title: 'Sáfrányos rizottó (Risotto alla Milanese)', steps: 'Vajon párolj üvegesre hagymát, pirítsd meg rajta a Carnaroli rizst, öntsd fel száraz fehérborral. Fokozatosan adagolj hozzá forró húslevest sáfrányszálakkal, majd hideg vajjal és parmezánnal krémesítsd.' },
  { id: 9, meal: 'Ebéd', chef: 'Antonino Cannavacciuolo', title: 'Spaghetti alla Nerano (Cukkinis spagetti)', steps: 'Vékonyra karikázott cukkinit süss aranybarnára bő olajban, itasd le. A kifőtt spagettit forgasd össze a cukkinivel, kevés tésztafőző vízzel, vajjal, bazsalikommal és bőséges reszelt provolone vagy parmezán sajttal.' },
  { id: 10, meal: 'Ebéd', chef: 'Alessandro Borghese', title: 'Spaghetti alla Carbonara', steps: 'Piríts ropogósra kockázott guancialét zsiradék nélkül. Keverj össze 4 tojássárgáját, 1 egész tojást, sok reszelt Pecorino Romanót és fekete borsot. A forró tésztát a tűzről lehúzva keverd össze a szalonnával, kevés főzővízzel és a tojásos krémmel.' },
  { id: 11, meal: 'Ebéd', chef: 'Gennaro Contaldo', title: 'Penne al pesto', steps: 'Turmixolj vagy mozsárban törj össze friss bazsalikomot, fokhagymát, fenyőmagot, parmezánt, pecorinót és olívaolajat. Forgasd össze a kifőtt pennével és egy kevés tésztafőző vízzel.' },
  { id: 12, meal: 'Ebéd', chef: 'Nikko Romito', title: 'Gombás risotto', steps: 'Szárított gombát áztass fel, az áztatólevét add a rizsalaphoz. A végén keverj bele pirított friss gombát és parmezánt.' },
  { id: 13, meal: 'Ebéd', chef: 'Massimo Bottura', title: 'Minőséges "Ecco" rizottó', steps: 'Sáfrányos rizsalaphoz adj vörösboros-húsleveses alapot, majd a végén légmentesen párold bele a parmezánt és a hideg vajat.' },
  { id: 14, meal: 'Ebéd', chef: 'Giada De Laurentiis', title: 'Tonhalas-tetrazzini tészta', steps: 'Fetuccinít keverj össze tonhalas-krémsajtos szószval, borsóval és citromhéjjal, csak tálalás előtt add hozzá a tonhalat.' },
  { id: 15, meal: 'Ebéd', chef: 'Jamie Oliver', title: 'Egy serpenyős csirkés couscous', steps: 'Serpenyőben piríts csirkecombcsontot, adj hozzá zöldségeket, fűszereket és forró alaplét, majd tedd bele a couscoust, fedd le.' },
  { id: 16, meal: 'Ebéd', chef: 'Gennaro Contaldo', title: 'Zucchini-paradicsomos penne', steps: 'Süss cukkinit fokhagymás olívaolajon, keverd össze paradicsomszósszal és a kifőtt pennével, majd bazsalikommal finalize.' },
  { id: 17, meal: 'Ebéd', chef: 'Antonino Cannavacciuolo', title: 'Squash ragu pappardellával', steps: 'Sütőtököt párolj hagymás-vajas alapon, keverd össze darált hússal és paradicsomszósszal, tálald széles pappardelle tésztán.' },
  { id: 18, meal: 'Ebéd', chef: 'Giorgio Locatelli', title: 'Sajtos-tucson risotto', steps: 'Párolj rizst fehérboros alapon, a végén keverj bele túrót és parmezánt, díszítsd friss zöldségekkel.' },
  { id: 19, meal: 'Ebéd', chef: 'Massimo Bottura', title: 'Paradicsomos-leveses tortellini', steps: 'Házi tortellinit szolgálg paradicsomos húslevesben, friss bazsalikommal és parmezánra böszmarálva.' },
  { id: 20, meal: 'Ebéd', chef: 'Alessandro Borghese', title: 'Csirkehúsos caesar wrap', steps: 'Gegrillelt csirkemellet tekerj tortillába jégsalátával, parmezánnal és caesar öntettel — 5 perces ebéd.' },
  { id: 21, meal: 'Ebéd', chef: 'Beppe Bigazzi', title: 'Risotto Milanese klasszik', steps: 'A rizst pirítsd vajon, öntsd fel húslevessel és fahéjas sáfránnyal, a végén krémesítsd vajjal és parmezánnal.' },
  { id: 22, meal: 'Vacsora', chef: 'Dario Cecchini', title: 'Bistecca alla Fiorentina', steps: 'A szobahőmérsékletű, 3-4 cm vastag T-bone steaket fűszerezés nélkül dobd forró faszénre vagy öntöttvas serpenyőbe. Süsd oldalanként 4-5 percig, majd állítsd a csontra 5 percre. Pihentetés után szeleteld, sózd, borsozd és locsold meg olívaolajjal.' },
  { id: 23, meal: 'Vacsora', chef: 'Massimo Spigaroli', title: 'Római zsályás-sonkás borjúszelet (Saltimbocca alla Romana)', steps: 'Vékony borjúszeletekre fektess egy-egy szelet pármai sonkát és egy zsályalevelet, tűzd össze fogpiszkálóval. Lisztezett oldalukkal lefelé süsd meg vajon oldalanként 2 percig, majd önts alá száraz fehérbort, és forrald be a mártást.' },
  { id: 24, meal: 'Vacsora', chef: 'Valeria Piccini', title: 'Citromos-rozmaringos sertésszűz', steps: 'A sertésszűzérméket kérgesítsd meg olívaolajon friss rozmaringgal és fokhagymával, öntsd fel fehérborral és citromlével, majd fedő alatt párold puhára 10 perc alatt.' },
  { id: 25, meal: 'Vacsora', chef: 'Norbert Niederkofler', title: 'Hegyi sajtos-burgonyás serpenyős egytálétel', steps: 'Szeletelt főtt burgonyát piríts meg vajon és hagymán, majd a végén szórj rá karakteres hegyi sajtot (pl. fontina vagy parmezán), és fedő alatt olvaszd rá.' },
  { id: 26, meal: 'Vacsora', chef: 'Massimo Bottura', title: 'Padlizsános-parmezános lasagna', steps: 'Sült padlizsánkarikákat rétegezz béchamellel, parmezánnal és paradicsomszósszal, süsd 180 °C-on 30 percig.' },
  { id: 27, meal: 'Vacsora', chef: 'Gualtiero Marchesi', title: 'Egyszerű risotto alla Milanese', steps: 'Fokhagymás-vajas alapon pirítsd meg a rizst, fehérbort és húslevest önts rá sáfránnyal, krémesítsd vajjal.' },
  { id: 28, meal: 'Vacsora', chef: 'Antonino Cannavacciuolo', title: 'Grillezett hal Mediterranean', steps: 'Halfilét fűszerezett olívaolajban grillezz, szolgáld sült paradicsommal, olajbogyóval és citrommal.' },
  { id: 29, meal: 'Vacsora', chef: 'Alessandro Borghese', title: '4 akadásos húsgombócleves', steps: 'Darált húsból és zsemlyéből gombócot formálj, főzd paradicsomos levesben, tálald reszelt sajttal.' },
  { id: 30, meal: 'Vacsora', chef: 'Gennaro Contaldo', title: 'Gombás-sonkás tagliatelle', steps: 'Süss gombát fokhagymás vajban, keverd össze sonkával és tejszínes szósszal, forgasd a kifőtt tagliatellébe.' },
  { id: 31, meal: 'Vacsora', chef: 'Carlo Cracco', title: 'Tökös-deres gnocchi', steps: 'Sütőtökös gnocchit főzz, forgasd zsályás vajban, szórd parmezánnal és pirított mogyoróval.' },
  { id: 32, meal: 'Vacsora', chef: 'Massimo Spigaroli', title: 'Hagyományos osso buco', steps: 'Borjúszeleteket piríts meg zöldséges alapon, öntsd fel fehérborral és húslevessel, párold 2 órán át fedő alatt.' },
  { id: 33, meal: 'Vacsora', chef: 'Valeria Piccini', title: 'Paprikás csirkemell', steps: 'Csirkemellcsíkokat piríts, keverd össze hagymás-paprikás szósszal és tejföllel, tálald tésztával vagy rizzsel.' },
  { id: 34, meal: 'Vacsora', chef: 'Nikko Romito', title: 'Tésztás-leveses egyszerű vacsora', steps: 'Kis tésztát főzz sűrű paradicsomos zöldséglevesben, szolgáld parmezánnal és friss bazsalikommal.' },
  { id: 35, meal: 'Vacsora', chef: 'Jamie Oliver', title: 'Sült csirke citromos rozmaringgal', steps: 'Egész csirkét fűszerezz citrommal, rozmaringgal és fokhagymával, süsd 190 °C-on 1,5 órán át.' },
  { id: 36, meal: 'Vacsora', chef: 'Massimo Bottura', title: 'Háromcsokisöt tésztás rakott', steps: 'Rétegezz lasagna tésztát húsos raguval, béchamellel és parmezánnal, süsd aranybarnára.' },
  { id: 37, meal: 'Vacsora', chef: 'Giorgio Locatelli', title: 'Fokhagymás-garnélás spaghetti', steps: 'Garnélát süss fokhagymás olívaolajon chilivel, forgasd a spagettibe, díszítsd petrezselyemmel.' },
  { id: 38, meal: 'Vacsora', chef: 'Antonino Cannavacciuolo', title: 'Tökös-parmezános risotto', steps: 'Sütőtökpürét keverj a félkész rizottóba, krémesítsd parmezánnal és vajjal, szolgáld pirított magokkal.' },
  { id: 39, meal: 'Vacsora', chef: 'Gennaro Contaldo', title: 'Hagymás-borssos sertéskaraj', steps: 'Karajt süss vajon, öntsd fel hagymás-fehérborsos mártással, párold puhára, szolgáld polentával.' },
  { id: 40, meal: 'Vacsora', chef: 'Dario Cecchini', title: 'Peposo (borsos marhapörkölt)', steps: 'Marhahúst párolj vörösboros-fekete borsos szósszal fokhagymával, 2-3 órán át, szolgáld polentával.' },
  { id: 41, meal: 'Vacsora', chef: 'Massimo Spigaroli', title: 'Sonkás-rókagyümölcsös risotto', steps: 'Sütőtök-pürés rizottót keverj össze pirított sonkával és parmezánnal, krémesítsd vajjal.' },
  { id: 42, meal: 'Vacsora', chef: 'Carlo Cracco', title: 'Tökös tésztás gnocchi all\'anonima', steps: 'Gnocchit főzz, keverjük össze tökpürével, zsályás vajjal és parmezánnal — gyors hétköznapi vacsora.' },
  { id: 43, meal: 'Vacsora', chef: 'Valeria Piccini', title: 'Bordói marhamartini', steps: 'Marhahús szeleteket süss röviden, öntsd fel bordói vörösboros mártással, szolgáld párolt zöldségekkel.' },
  { id: 44, meal: 'Vacsora', chef: 'Nikko Romito', title: 'Fokhagymás-cukkinis risotto', steps: 'Cukkinit párold fokhagymás olívaolajon, keverd a rizottóba, krémesítsd parmezánnal.' },
  { id: 45, meal: 'Vacsora', chef: 'Giada De Laurentiis', title: 'Csirkés-parmezános tagliatelle', steps: 'Grillezett csirkemellcsíkokat forgasd krémes parmezános szósszal a tagliatellén, díszítsd petrezselyemmel.' },
  { id: 46, meal: 'Vacsora', chef: 'Jamie Oliver', title: 'Sült lazac citromos kéreggel', steps: 'Lazacfilét kenj meg mustáros-citromos kéreggel, süsd 200 °C-on 12-15 percig, szolgáld spárgával.' },
  { id: 47, meal: 'Vacsora', chef: 'Alessandro Borghese', title: 'Gyors húsgombócos penne', steps: 'Darált húsból kis gombócokat formálj, piríts meg, keverd paradicsomszósszal a pennébe.' },
  { id: 48, meal: 'Vacsora', chef: 'Gualtiero Marchesi', title: 'Sáfrányos risotto egyszerűen', steps: 'Rizst párolj húslevesen sáfránnyal, a végén keverj bele hideg vajat és parmezánt — 20 perc alatt kész.' },
  { id: 49, meal: 'Vacsora', chef: 'Massimo Bottura', title: 'Parmezános-tökös lasagnetta', steps: 'Kis lasagnákat rétegezz sütőtökpürével és parmezános béchamellel, süsd 180 °C-on 25 percig.' },
  { id: 50, meal: 'Vacsora', chef: 'Gennaro Contaldo', title: 'Sült kolbász lencsével', steps: 'Kolbászt grillezz, szolgáld fűszeres lencseraguval — olasz szilveszteri klasszik.' },
  { id: 51, meal: 'Vacsora', chef: 'Antonino Cannavacciuolo', title: 'Tökös-gorgonzolás risotto', steps: 'Rizottót készíts, a végén keverj bele sütőtökpürét és gorgonzolát, szolgáld dióval.' },
  { id: 52, meal: 'Vacsora', chef: 'Dario Cecchini', title: 'Rántott szelet citromos majonézzel', steps: 'Borjú- vagy sertésszeletet pánezd be liszt-tojás-zsemlyemorzsába, süsd bő olajban, citrommal tálald.' },
  { id: 53, meal: 'Vacsora', chef: 'Giorgio Locatelli', title: 'Tonhalas-paradicsomos pasta', steps: 'Paradicsomszószba keverj jó minőségű konzerv tonhalat, olajbogyót és caper-t, forgasd a tésztába.' },
  { id: 54, meal: 'Vacsora', chef: 'Carlo Cracco', title: 'Szűzmarha sült zöldségágyon', steps: 'Szűzmarhát süss rózsásra, szolgáld sült gyökérzöldségeken és vörösboros jus-szal.' },
  { id: 55, meal: 'Vacsora', chef: 'Massimo Spigaroli', title: 'Culatella-gombás rizottó', steps: 'Rizottót készíts, a végén keverj bele vékonyra szeletelt culatellót és pirított gombát.' },
  { id: 56, meal: 'Vacsora', chef: 'Valeria Piccini', title: 'Báránycomb rozmaringos burgonyával', steps: 'Báránycombot fűszerezz rozmaringgal és fokhagymával, süsd burgonyával együtt 180 °C-on 1,5 órán át.' },
  { id: 57, meal: 'Vacsora', chef: 'Nikko Romito', title: 'Leveses-tésztagolyó', steps: 'Kis húsgombócokat főzz sűrű paradicsomos levesben, szolgáld bazsalikommal és parmezánnal.' },
  { id: 58, meal: 'Vacsora', chef: 'Jamie Oliver', title: 'Egytálcsás csirke-rizottó', steps: 'Csirkecombokat piríts meg, öntsd rá a rizst és az alaplét, fedő alatt süssd 25 percig egy serpenyőben.' },
  { id: 59, meal: 'Vacsora', chef: 'Gennaro Contaldo', title: 'Sült csülök káposztával', steps: 'Sertéscsülköt párolj sörrel és fokhagymával, szolgáld párolt káposztával — hegyleggel vacsora.' },
  { id: 60, meal: 'Vacsora', chef: 'Norbert Niederkofler', title: 'Hegyi egytál: tészta, sajt, burgonya', steps: 'Főtt burgonyát és tésztát keverj össze pirított hagymával és hegyi sajttal, süsd röviden a sütőben.' },
];

export interface RecipeFilter {
  id: string;
  label: string;
  match: (recipe: Recipe) => boolean;
}

export const RECIPE_FILTERS: RecipeFilter[] = [
  { id: 'all', label: 'Mind', match: () => true },
  { id: 'egg', label: 'Tojásos', match: (r) => /tojás|tükörtojás|sárgáj/i.test(r.title + r.steps) },
  { id: 'pasta', label: 'Tésztás', match: (r) => /spagetti|penne|tagliatelle|pappardelle|fettuccin|tészta|pasta|gnocchi/i.test(r.title) },
  { id: 'risotto', label: 'Rizottó', match: (r) => /rizottó|risotto/i.test(r.title) },
  { id: 'pan', label: 'Egy serpenyős', match: (r) => /serpenyő|egy serpenyős|egy pan/i.test(r.title + r.steps) },
  { id: 'nooven', label: 'Sütő nélkül', match: (r) => !/süsd|sütő|grillezzz|grillezz/i.test(r.steps) },
  { id: 'meatless', label: 'Húsmentes', match: (r) => !/hús|csirke|marha|sertés|bárány|sonka|kolbász|szalonna|guanciale|tonhal|hal|lazac|garnéla|borjú|steak/i.test(r.title + r.steps) },
];

export const CIMBI_PLAN_TAG = 'Cimbivel tervezve';
export const CIMBI_PLAN_ROUTE_PREFIX = 'Cimbivel tervezve (';
export const CIMBI_PLAN_RECIPE_PREFIX = 'Cimbivel tervezve — recept: ';

export type PlannerLevel = Extract<SkillLevel, SkillLevel>;
export type CimbiSector = SectorId;
