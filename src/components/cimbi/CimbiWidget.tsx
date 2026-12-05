import { useCallback, useEffect, useRef, useState } from 'react';
import { ChefHat, Route, Send, Snowflake, X } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { RECIPES } from '@/data/recipes';
import { SKILL_LABELS, describeStep, type LiftWait, type RouteSummary, type SkillLevel } from '@/lib/routeCalculator';
import { formatClock, formatMinutes } from '@/lib/format';
import { sendChatMessage } from '@/hooks/useChatMessages';

export interface RouteDraft {
  steps: RouteSummary['steps'];
  summary: RouteSummary;
  skill: SkillLevel;
  wait: LiftWait;
}

interface Position {
  x: number;
  y: number;
}

const STORAGE_KEY = 'folgari-cimbi-position';
const WIDGET_SIZE = 56;
const LONG_PRESS_MS = 450;

const DEFAULT_POSITION = (): Position => ({
  x: Math.max(8, window.innerWidth - WIDGET_SIZE - 12),
  y: Math.max(8, Math.round(window.innerHeight / 2 - WIDGET_SIZE / 2)),
});

const loadPosition = (): Position => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Position;
      if (typeof parsed.x === 'number' && typeof parsed.y === 'number') return parsed;
    }
  } catch {
    // ignore malformed storage
  }
  return DEFAULT_POSITION();
};

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

interface CimbiWidgetProps {
  draft: RouteDraft | null;
}

export default function CimbiWidget({ draft }: CimbiWidgetProps) {
  const { member } = useApp();
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<Position>(loadPosition);
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const dragState = useRef<{ pointerId: number; offsetX: number; offsetY: number } | null>(null);
  const longPressTimer = useRef<number | null>(null);
  const suppressClick = useRef(false);

  useEffect(() => {
    const handleResize = () => {
      setPosition((current) => ({
        x: clamp(current.x, 8, Math.max(8, window.innerWidth - WIDGET_SIZE - 8)),
        y: clamp(current.y, 8, Math.max(8, window.innerHeight - WIDGET_SIZE - 8)),
      }));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const startLongPress = () => {
    longPressTimer.current = window.setTimeout(() => {
      longPressTimer.current = null;
      setDragging(true);
      suppressClick.current = true;
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) navigator.vibrate?.(20);
    }, LONG_PRESS_MS);
  };

  const cancelLongPress = () => {
    if (longPressTimer.current !== null) {
      window.clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.button !== undefined && event.button !== 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    dragState.current = {
      pointerId: event.pointerId,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top,
    };
    startLongPress();
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    const state = dragState.current;
    if (!state || state.pointerId !== event.pointerId) return;
    if (!dragging) {
      // A quick finger movement before the timer fires cancels the long press.
      cancelLongPress();
      return;
    }
    event.preventDefault();
    setPosition({
      x: clamp(event.clientX - state.offsetX, 8, Math.max(8, window.innerWidth - WIDGET_SIZE - 8)),
      y: clamp(event.clientY - state.offsetY, 8, Math.max(8, window.innerHeight - WIDGET_SIZE - 8)),
    });
  };

  const endDrag = useCallback(
    (moved: boolean) => {
      cancelLongPress();
      const wasDragging = dragging;
      dragState.current = null;
      setDragging(false);
      if (wasDragging) {
        setPosition((current) => {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
          return current;
        });
        suppressClick.current = true;
        return;
      }
      if (moved) {
        suppressClick.current = true;
        return;
      }
      if (suppressClick.current) {
        suppressClick.current = false;
        return;
      }
      setOpen((value) => !value);
      setStatus(null);
    },
    [dragging],
  );

  const handlePointerUp = (event: React.PointerEvent<HTMLButtonElement>) => {
    const state = dragState.current;
    if (!state || state.pointerId !== event.pointerId) return;
    endDrag(false);
  };

  const handlePointerCancel = (event: React.PointerEvent<HTMLButtonElement>) => {
    const state = dragState.current;
    if (!state || state.pointerId !== event.pointerId) return;
    cancelLongPress();
    dragState.current = null;
    setDragging(false);
  };

  const routeText = draft
    ? draft.summary.steps.map((step) => describeStep(step).target).join(' → ')
    : '';

  const publishRoute = async () => {
    if (!draft) return;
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
    setStatus(sent ? 'Az útvonal a chatbe került.' : 'A küldés nem sikerült, próbáld újra.');
  };

  const publishRecipe = async (title: string, steps: string) => {
    const sent = await sendChatMessage({
      memberId: member.id,
      body: `Cimbivel tervezve — recept: ${title}\n${steps}`,
    });
    setStatus(sent ? `A recept a chatbe került: ${title}` : 'A küldés nem sikerült, próbáld újra.');
  };

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Cimbi ablak bezárása"
          onClick={() => {
            setOpen(false);
            setStatus(null);
          }}
          className="fixed inset-0 z-40 cursor-default bg-slate-900/20"
        />
      )}

      <section
        aria-label="Cimbi tervezőablak"
        className="fixed z-50 flex w-[280px] flex-col overflow-hidden rounded-2xl bg-white shadow-xl shadow-slate-900/25 ring-1 ring-sky-200"
        style={{
          left: position.x - 190 + WIDGET_SIZE / 2,
          top: position.y + WIDGET_SIZE + 8,
          visibility: open ? 'visible' : 'hidden',
          opacity: open ? 1 : 0,
          transform: 'translateY(4px)',
          transition: 'opacity 150ms ease, transform 150ms ease',
          pointerEvents: open ? 'auto' : 'none',
        }}
      >
        <header className="flex items-center justify-between bg-gradient-to-r from-sky-600 to-sky-500 px-3 py-2.5 text-white">
          <div className="flex items-center gap-2">
            <Snowflake className="h-4 w-4" aria-hidden="true" />
            <span className="text-sm font-bold">Cimbi tervei</span>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Bezárás"
            className="rounded-full p-1 transition hover:bg-white/20"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </header>

        <div className="flex max-h-[60vh] flex-col gap-3 overflow-y-auto p-3">
          <section>
            <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-600">
              <Route className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
              Tervezett útvonal
            </h3>
            {draft && draft.summary.steps.length > 0 ? (
              <div className="mt-2 flex flex-col gap-2 rounded-xl bg-sky-50 p-3 ring-1 ring-sky-100">
                <p className="text-sm leading-relaxed text-slate-800">{routeText}</p>
                <p className="text-xs text-slate-600">
                  Összesen: {formatMinutes(draft.summary.totalMinutes)} • {SKILL_LABELS[draft.skill]}
                </p>
                <button
                  type="button"
                  onClick={publishRoute}
                  className="flex h-10 items-center justify-center gap-2 rounded-xl bg-sky-600 text-sm font-semibold text-white transition hover:bg-sky-700 active:scale-[0.98]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Közzététel a chatben
                </button>
              </div>
            ) : (
              <p className="mt-2 rounded-xl border border-dashed border-slate-300 p-3 text-sm text-slate-600">
                Először tervezz egy útvonalat a Sítervezőben, itt egy gombnyomással megosztod.
              </p>
            )}
          </section>

          <section>
            <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-600">
              <ChefHat className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
              Receptek
            </h3>
            <ul className="mt-2 flex flex-col gap-2">
              {RECIPES.map((recipe) => (
                <li key={recipe.id} className="rounded-xl bg-amber-50 p-3 ring-1 ring-amber-100">
                  <p className="text-sm font-semibold text-slate-900">{recipe.title}</p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {recipe.meal} • {recipe.chef}
                  </p>
                  <button
                    type="button"
                    onClick={() => publishRecipe(recipe.title, recipe.steps)}
                    className="mt-2 flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-amber-500 text-xs font-semibold text-white transition hover:bg-amber-600 active:scale-[0.98]"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    Közzététel a chatben
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {status && <p className="rounded-xl bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800">{status}</p>}
        </div>
      </section>

      <button
        type="button"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        aria-label={open ? 'Cimbi ablak bezárása' : 'Cimbi ablak megnyitása'}
        aria-expanded={open}
        className={`fixed z-50 flex h-14 w-14 touch-none items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-sky-700 text-white shadow-lg shadow-sky-900/40 ring-2 ring-white transition-transform ${
          dragging ? 'scale-110 shadow-2xl' : 'hover:scale-105 active:scale-95'
        }`}
        style={{ left: position.x, top: position.y }}
      >
        <Snowflake className="h-7 w-7" aria-hidden="true" />
        <span className="pointer-events-none absolute -bottom-5 whitespace-nowrap rounded-full bg-slate-900/80 px-2 py-0.5 text-[10px] font-medium text-white">
          {dragging ? 'Áthelyezés...' : 'Cimbi'}
        </span>
      </button>
    </>
  );
}
