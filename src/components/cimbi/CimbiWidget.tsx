import { useCallback, useEffect, useRef, useState } from 'react';
import { Snowflake } from 'lucide-react';
import CimbiApp from '@/components/cimbi/CimbiApp';
import type { RouteDraft } from '@/lib/routeDraft';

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
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<Position>(loadPosition);
  const [dragging, setDragging] = useState(false);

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

  return (
    <>
      {open && <CimbiApp draft={draft} onClose={() => setOpen(false)} />}

      <button
        type="button"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        aria-label={open ? 'Cimbi bezárása' : 'Cimbi megnyitása'}
        aria-expanded={open}
        className={`fixed z-[60] flex h-14 w-14 touch-none items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-sky-700 text-white shadow-lg shadow-sky-900/40 ring-2 ring-white transition-transform ${
          dragging ? 'scale-110 shadow-2xl' : 'hover:scale-105 active:scale-95'
        }`}
        style={{ left: position.x, top: position.y }}
      >
        {open ? <span className="text-2xl font-bold leading-none">×</span> : <Snowflake className="h-7 w-7" aria-hidden="true" />}
        <span className="pointer-events-none absolute -bottom-5 whitespace-nowrap rounded-full bg-slate-900/80 px-2 py-0.5 text-[10px] font-medium text-white">
          {dragging ? 'Áthelyezés...' : 'Cimbi'}
        </span>
      </button>
    </>
  );
}
