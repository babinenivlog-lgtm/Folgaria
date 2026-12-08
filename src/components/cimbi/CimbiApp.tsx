import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Bus,
  ChefHat,
  MapPin,
  Mountain,
  Send,
  Snowflake,
  Sparkles,
  Utensils,
  X,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { RECIPES, RECIPE_FILTERS, type Recipe } from '@/data/recipes';
import { BUS_LINES, BUS_NOTICE, CIMBI_HUTS, EDUCATION_PROGRAMS, type CimbiArea } from '@/data/cimbiData';
import { GREETING, MAIN_MENU_TEXT, MAIN_MENU_CHIPS, respond, recipeShareBody, type CimbiBotMessage, type CimbiMemory, type CimbiUserTurn } from '@/lib/cimbiChat';
import { sendChatMessage } from '@/hooks/useChatMessages';
import { SKILL_LABELS, describeStep } from '@/lib/routeCalculator';
import { formatClock, formatMinutes } from '@/lib/format';
import type { RouteDraft } from '@/lib/routeDraft';

type View = 'chat' | 'planner' | 'education' | 'skibus' | 'hutte' | 'cooking';

interface CimbiAppProps {
  draft: RouteDraft | null;
  onClose: () => void;
}

const VIEW_TABS: { id: View; label: string; icon: typeof ChefHat }[] = [
  { id: 'chat', label: 'Csevegés', icon: Snowflake },
  { id: 'planner', label: 'Tervező', icon: MapPin },
  { id: 'education', label: 'Oktatás', icon: BookOpen },
  { id: 'skibus', label: 'Skibusz', icon: Bus },
  { id: 'hutte', label: 'Hütték', icon: Mountain },
  { id: 'cooking', label: 'Főzés', icon: ChefHat },
];

export default function CimbiApp({ draft, onClose }: CimbiAppProps) {
  const { member } = useApp();
  const [view, setView] = useState<View>('chat');
  const [userTurns, setUserTurns] = useState<CimbiUserTurn[]>([]);
  const [botMessages, setBotMessages] = useState<CimbiBotMessage[]>([GREETING]);
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const [thinking, setThinking] = useState(false);
  const memoryRef = useRef<CimbiMemory>({ pendingRoute: null, lastArea: 'folgaria', fallbackCount: 0 });
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [botMessages, userTurns, thinking]);

  const send = useCallback(async (raw: string) => {
    const text = raw.trim();
    if (!text || thinking) return;
    const userTurn: CimbiUserTurn = { id: `u-${Date.now()}`, text };
    setUserTurns((current) => [...current, userTurn]);
    setInput('');
    setThinking(true);
    const result = respond(text, memoryRef.current);
    memoryRef.current = result.memory;
    await new Promise((resolve) => setTimeout(resolve, 350));
    setBotMessages((current) => [...current, { id: `b-${Date.now()}`, text: result.reply, chips: result.chips }]);
    setThinking(false);
  }, [thinking]);

  const resetChat = () => {
    setUserTurns([]);
    setBotMessages([GREETING]);
    memoryRef.current = { pendingRoute: null, lastArea: memoryRef.current.lastArea, fallbackCount: 0 };
    setStatus(null);
  };

  const handleChip = (chip: string) => {
    if (chip === 'Új csevegés') {
      resetChat();
      return;
    }
    if (chip === 'Főmenü') {
      setView('chat');
      setBotMessages((current) => [...current, { id: `b-${Date.now()}`, text: MAIN_MENU_TEXT, chips: MAIN_MENU_CHIPS }]);
      return;
    }
    if (chip === 'Oktatás megnyitása' || chip === 'Oktatás') {
      setView('education');
      return;
    }
    if (chip === 'Skibus megnyitása' || chip === 'Síbusz menetrend') {
      setView('skibus');
      return;
    }
    if (chip === 'Főzés megnyitása' || chip === 'Mit főzzek?') {
      setView('cooking');
      return;
    }
    if (chip === 'Tervezzünk!') {
      setView('planner');
      return;
    }
    void send(chip);
  };

  const publishRoute = async () => {
    if (!draft) return;
    const routeText = draft.summary.steps.map((step) => describeStep(step).target).join(' → ');
    const arrival = new Date(Date.now() + draft.summary.totalMinutes * 60000);
    const sent = await sendChatMessage({
      memberId: member.id,
      body: `Cimbivel tervezve (${SKILL_LABELS[draft.skill]}): ${routeText}. Várható érkezés: ${formatClock(arrival)} (${formatMinutes(draft.summary.totalMinutes)})`,
      route: {
        ...draft.summary,
        arrivalAt: arrival.toISOString(),
        skill: draft.skill,
        wait: draft.wait,
      },
    });
    setStatus(sent ? 'Az útvonal a családi chatbe került.' : 'A küldés nem sikerült, próbáld újra.');
  };

  const publishRecipe = async (recipe: Recipe) => {
    const sent = await sendChatMessage({ memberId: member.id, body: recipeShareBody(recipe) });
    setStatus(sent ? `A recept a családi chatbe került: ${recipe.title}` : 'A küldés nem sikerült, próbáld újra.');
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-50">
      <header className="flex items-center justify-between gap-2 bg-gradient-to-r from-sky-600 to-sky-500 px-4 py-3 text-white">
        <div className="flex items-center gap-2">
          <Snowflake className="h-5 w-5" aria-hidden="true" />
          <div>
            <p className="text-base font-bold leading-tight">Cimbi</p>
            <p className="text-xs text-sky-100 leading-tight">A személyes sívidék-segítő</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cimbi bezárása"
          className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-white/20 active:scale-95"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </header>

      <nav className="flex gap-1 overflow-x-auto border-b border-sky-100 bg-white px-2 py-2">
        {VIEW_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = view === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setView(tab.id)}
              aria-pressed={active}
              className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                active ? 'bg-sky-600 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </nav>

      <div className="flex-1 overflow-y-auto" ref={listRef}>
        {view === 'chat' && (
          <ChatView
            userTurns={userTurns}
            botMessages={botMessages}
            thinking={thinking}
            draft={draft}
            status={status}
            onChip={handleChip}
            onSend={send}
            onPublishRoute={publishRoute}
          />
        )}
        {view === 'planner' && <PlannerView onAsk={(text) => { setView('chat'); void send(text); }} />}
        {view === 'education' && <EducationView />}
        {view === 'skibus' && <BusView />}
        {view === 'hutte' && <HutteView />}
        {view === 'cooking' && <CookingView onPublish={publishRecipe} />}
        {status && view !== 'chat' && (
          <p className="mx-4 my-2 rounded-xl bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-800 ring-1 ring-emerald-100">{status}</p>
        )}
      </div>
    </div>
  );
}

interface ChatViewProps {
  userTurns: CimbiUserTurn[];
  botMessages: CimbiBotMessage[];
  thinking: boolean;
  draft: RouteDraft | null;
  status: string | null;
  onChip: (chip: string) => void;
  onSend: (text: string) => void;
  onPublishRoute: () => void;
}

function ChatView({ userTurns, botMessages, thinking, draft, status, onChip, onSend, onPublishRoute }: ChatViewProps) {
  const [value, setValue] = useState('');

  const submit = () => {
    if (!value.trim()) return;
    onSend(value);
    setValue('');
  };

  const lastChips = botMessages.length > 0 ? botMessages[botMessages.length - 1].chips : [];

  return (
    <div className="mx-auto flex w-full max-w-[720px] flex-col gap-3 px-3 pb-6 pt-4">
      {draft && draft.summary.steps.length > 0 && (
        <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-sky-100">
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-sky-700">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            Sítervezőben összeállított útvonal
          </p>
          <p className="mt-2 text-sm text-slate-800">
            {draft.summary.steps.map((step) => describeStep(step).target).join(' → ')}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            {formatMinutes(draft.summary.totalMinutes)} • {SKILL_LABELS[draft.skill]}
          </p>
          <button
            type="button"
            onClick={onPublishRoute}
            className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-sky-600 text-sm font-semibold text-white transition hover:bg-sky-700 active:scale-[0.98]"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            Közzététel a családi chatben
          </button>
          {status && <p className="mt-2 text-xs font-medium text-emerald-700">{status}</p>}
        </div>
      )}

      <Bubble role="bot" text={botMessages.length === 1 ? botMessages[0].text : undefined} />
      {botMessages.slice(1).map((message, index) => (
        <div key={message.id} className="flex flex-col gap-3">
          <Bubble role="bot" text={message.text} />
          {index === botMessages.length - 2 && message.chips.length > 0 && (
            <div className="flex flex-wrap gap-2 pl-10">
              {message.chips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => onChip(chip)}
                  className="rounded-full border border-sky-200 bg-white px-3 py-1.5 text-xs font-semibold text-sky-700 transition hover:bg-sky-50 active:scale-95"
                >
                  {chip}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
      {userTurns.map((turn, index) => (
        <Bubble key={turn.id} role="user" text={turn.text} index={index} />
      ))}

      {thinking && (
        <p className="pl-10 text-xs text-slate-500">Cimbi gépel...</p>
      )}

      {userTurns.length === 0 && lastChips.length > 0 && (
        <div className="flex flex-wrap gap-2 pl-10">
          {GREETING.chips.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => onChip(chip)}
              className="rounded-full border border-sky-200 bg-white px-3 py-1.5 text-xs font-semibold text-sky-700 transition hover:bg-sky-50 active:scale-95"
            >
              {chip}
            </button>
          ))}
        </div>
      )}

      <div className="sticky bottom-0 mt-2 flex gap-2 bg-slate-50/95 py-3 backdrop-blur">
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') submit();
          }}
          placeholder="Írj Cimbinek..."
          aria-label="Üzenet Cimbinek"
          className="h-11 flex-1 rounded-full border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
        />
        <button
          type="button"
          onClick={submit}
          aria-label="Üzenet küldése"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-sky-600 text-white transition hover:bg-sky-700 active:scale-95"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <p className="pb-2 text-center text-[11px] text-slate-400">Offline – Cimbi a készüléked válaszol.</p>
    </div>
  );
}

function Bubble({ role, text, index }: { role: 'user' | 'bot'; text?: string; index?: number }) {
  if (role === 'user') {
    return (
      <div className="flex justify-end">
        <p className="max-w-[80%] rounded-2xl rounded-br-sm bg-sky-600 px-4 py-2.5 text-sm leading-relaxed text-white shadow-sm">
          {text}
        </p>
      </div>
    );
  }
  return (
    <div className="flex items-start gap-2">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-sky-700 text-white">
        <Snowflake className="h-4 w-4" aria-hidden="true" />
      </div>
      <p className="max-w-[85%] whitespace-pre-line rounded-2xl rounded-bl-sm bg-white px-4 py-2.5 text-sm leading-relaxed text-slate-800 shadow-sm ring-1 ring-slate-100">
        {text ?? GREETING.text}
        {index !== undefined && index >= 0 && <span className="sr-only">(válasz)</span>}
      </p>
    </div>
  );
}

function PlannerView({ onAsk }: { onAsk: (text: string) => void }) {
  const [area, setArea] = useState<CimbiArea>('folgaria');
  return (
    <div className="mx-auto w-full max-w-[720px] px-4 py-4">
      <div className="flex gap-2">
        {(['folgaria', 'lavarone'] as CimbiArea[]).map((next) => (
          <button
            key={next}
            type="button"
            onClick={() => setArea(next)}
            aria-pressed={area === next}
            className={`flex-1 rounded-xl px-3 py-2 text-sm font-semibold transition ${
              area === next ? 'bg-sky-600 text-white' : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50'
            }`}
          >
            {next === 'folgaria' ? 'Folgaria' : 'Lavarone'}
          </button>
        ))}
      </div>
      <div className="mt-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
        <p className="text-sm leading-relaxed text-slate-700">
          A részletes, lépésenkénti tervező a <strong>Sítervező</strong> fülön él (Tervező menü a fő navigációban). Itt Cimbi gyorsan segít:
          indíts egy tervezést a csevegésben, és kimutatja a megfelelő pályákat, hüttéket és figyelmeztetéseket.
        </p>
        <button
          type="button"
          onClick={() => onAsk(`Tervezzünk ${area === 'folgaria' ? 'Folgarián' : 'Lavaronén'}!`)}
          className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-sky-600 text-sm font-semibold text-white transition hover:bg-sky-700 active:scale-[0.98]"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          Tervezés indítása Cimbivel
        </button>
      </div>
    </div>
  );
}

function EducationView() {
  const [openId, setOpenId] = useState<string | null>(EDUCATION_PROGRAMS[0]?.id ?? null);
  const [done, setDone] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem('cimbi-education-progress') ?? '{}') as Record<string, boolean>;
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem('cimbi-education-progress', JSON.stringify(done));
  }, [done]);

  return (
    <div className="mx-auto w-full max-w-[720px] px-4 py-4">
      {EDUCATION_PROGRAMS.map((program) => (
        <section key={program.id} className="mb-4 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
          <button
            type="button"
            onClick={() => setOpenId(openId === program.id ? null : program.id)}
            aria-expanded={openId === program.id}
            className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left transition hover:bg-slate-50"
          >
            <div>
              <p className="text-sm font-bold text-slate-900">{program.title}</p>
              <p className="text-xs text-slate-500">{program.subtitle}</p>
            </div>
            <span className="text-xs font-semibold text-sky-700">{openId === program.id ? '–' : '+'}</span>
          </button>
          {openId === program.id && (
            <div className="border-t border-slate-100 px-4 py-3">
              {program.modules.map((module) => (
                <div key={module.id} className="mb-3 last:mb-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-800">{module.title}</p>
                    <button
                      type="button"
                      onClick={() => setDone((current) => ({ ...current, [module.id]: !current[module.id] }))}
                      aria-pressed={!!done[module.id]}
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                        done[module.id] ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {done[module.id] ? 'Kész ✓' : 'Megjelölés'}
                    </button>
                  </div>
                  {module.sections.map((section) => (
                    <div key={section.h} className="mt-2 rounded-xl bg-slate-50 p-3">
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-600">{section.h}</p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-700">{section.t}</p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}

function BusView() {
  return (
    <div className="mx-auto w-full max-w-[720px] px-4 py-4">
      <p className="mb-3 rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900 ring-1 ring-amber-100">{BUS_NOTICE}</p>
      {BUS_LINES.map((line) => (
        <section key={line.line} className="mb-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
          <p className="text-sm font-bold text-sky-800">{line.line}</p>
          <p className="mt-0.5 text-xs text-slate-500">{line.desc}</p>
          <ul className="mt-2 flex flex-col gap-1">
            {line.rows.map((row) => (
              <li key={row} className="rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-700">{row}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function HutteView() {
  const [area, setArea] = useState<CimbiArea>('folgaria');
  const [needCard, setNeedCard] = useState(false);
  const [needGlutenFree, setNeedGlutenFree] = useState(false);
  const [open, setOpen] = useState<string | null>(null);

  const huts = CIMBI_HUTS.filter(
    (hut) => hut.area === area && (!needCard || hut.card) && (!needGlutenFree || hut.glutenFree),
  );

  return (
    <div className="mx-auto w-full max-w-[720px] px-4 py-4">
      <div className="flex gap-2">
        {(['folgaria', 'lavarone'] as CimbiArea[]).map((next) => (
          <button
            key={next}
            type="button"
            onClick={() => setArea(next)}
            aria-pressed={area === next}
            className={`flex-1 rounded-xl px-3 py-2 text-sm font-semibold transition ${
              area === next ? 'bg-sky-600 text-white' : 'bg-white text-slate-700 ring-1 ring-slate-200'
            }`}
          >
            {next === 'folgaria' ? 'Folgaria (16)' : 'Lavarone'}
          </button>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <FilterChip active={needCard} onClick={() => setNeedCard((v) => !v)} label="Kártyás" />
        <FilterChip active={needGlutenFree} onClick={() => setNeedGlutenFree((v) => !v)} label="Gluténmentes" />
      </div>

      <div className="mt-3 flex flex-col gap-3">
        {huts.map((hut) => (
          <article key={hut.id} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
            <button type="button" onClick={() => setOpen(open === hut.id ? null : hut.id)} className="w-full text-left" aria-expanded={open === hut.id}>
              <p className="text-sm font-bold text-slate-900">{hut.name}</p>
              <p className="text-xs text-slate-500">
                {hut.zone} • 🕒 {hut.hours} • 💶 {hut.price}
              </p>
            </button>
            {open === hut.id && (
              <div className="mt-3 flex flex-col gap-2 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
                <p>📞 {hut.phone}</p>
                <p>💳 {hut.card ? 'Bankkártya elfogadva' : 'Készpénz ajánlott'}</p>
                <p>🚻 {hut.wc ? 'WC elérhető' : 'WC nem igazolt'}</p>
                <p>🌾 {hut.glutenFree ? 'Gluténmentes opció' : 'Gluténmentes opció nem igazolt'}</p>
                <p>🍽️ {hut.dishes.join(', ')}</p>
                <p>🍷 {hut.drinks.join(', ')}</p>
                <p className="text-xs italic text-slate-500">Következtetés, nem hivatalos adat.</p>
              </div>
            )}
          </article>
        ))}
        {huts.length === 0 && <p className="rounded-2xl bg-white p-4 text-sm text-slate-600 ring-1 ring-slate-100">Nincs a szűrőknek megfelelő hütte.</p>}
      </div>
    </div>
  );
}

function FilterChip({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
        active ? 'bg-sky-600 text-white' : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50'
      }`}
    >
      {label}
    </button>
  );
}

function CookingView({ onPublish }: { onPublish: (recipe: Recipe) => void }) {
  const [filterId, setFilterId] = useState('all');
  const [query, setQuery] = useState('');
  const [suggestion, setSuggestion] = useState<Recipe | null>(null);

  const filter = RECIPE_FILTERS.find((item) => item.id === filterId) ?? RECIPE_FILTERS[0];
  const list = useMemo(
    () =>
      RECIPES.filter(filter.match).filter((recipe) =>
        query.trim() ? (recipe.title + recipe.chef).toLowerCase().includes(query.trim().toLowerCase()) : true,
      ),
    [filter, query],
  );

  return (
    <div className="mx-auto w-full max-w-[720px] px-4 py-4">
      <button
        type="button"
        onClick={() => setSuggestion(RECIPES[Math.floor(Math.random() * RECIPES.length)])}
        className="mb-3 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-amber-500 text-sm font-semibold text-white transition hover:bg-amber-600 active:scale-[0.98]"
      >
        <Utensils className="h-4 w-4" aria-hidden="true" />
        Mit főzzek ma?
      </button>
      {suggestion && (
        <article className="mb-3 rounded-2xl bg-amber-50 p-4 ring-1 ring-amber-100">
          <p className="text-sm font-bold text-slate-900">{suggestion.title}</p>
          <p className="text-xs text-slate-600">
            {suggestion.chef} • {suggestion.meal}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">{suggestion.steps}</p>
        </article>
      )}

      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Keresés cím vagy séf szerint..."
        aria-label="Receptkeresés"
        className="mb-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
      />
      <div className="mb-3 flex flex-wrap gap-2">
        {RECIPE_FILTERS.map((item) => (
          <FilterChip key={item.id} active={filterId === item.id} onClick={() => setFilterId(item.id)} label={item.label} />
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {list.map((recipe) => (
          <article key={recipe.id} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
            <p className="text-sm font-bold text-slate-900">{recipe.title}</p>
            <p className="text-xs text-slate-500">
              {recipe.chef} • {recipe.meal}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{recipe.steps}</p>
            <button
              type="button"
              onClick={() => onPublish(recipe)}
              className="mt-3 flex h-9 items-center justify-center gap-2 rounded-lg bg-sky-600 px-3 text-xs font-semibold text-white transition hover:bg-sky-700 active:scale-[0.98]"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              Közzététel a chatben
            </button>
          </article>
        ))}
        {list.length === 0 && <p className="rounded-2xl bg-white p-4 text-sm text-slate-600 ring-1 ring-slate-100">Nincs találat.</p>}
      </div>
    </div>
  );
}
