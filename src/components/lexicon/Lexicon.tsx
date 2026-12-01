import { useMemo, useState } from 'react';
import { BookOpen, Search, UtensilsCrossed, CableCar } from 'lucide-react';
import {
  LEXICON_HUTS,
  LEXICON_LIFTS,
  LEXICON_PISTES,
  LEXICON_SECTORS,
  isHutOpenNow,
  isLiftOpenNow,
  type LexiconPisteColor,
  type LexiconSectorId,
} from '@/data/lexicon';
import LexiconDetailModal from '@/components/lexicon/LexiconDetailModal';

type LexiconTab = 'pistes' | 'lifts' | 'huts';

const COLOR_BADGE: Record<LexiconPisteColor, { dot: string; label: string }> = {
  blue: { dot: 'bg-sky-500', label: 'Kék' },
  red: { dot: 'bg-red-600', label: 'Piros' },
  black: { dot: 'bg-slate-900', label: 'Fekete' },
};

const COLOR_FILTERS: { id: 'all' | LexiconPisteColor; label: string; dot?: string }[] = [
  { id: 'all', label: 'Összes' },
  { id: 'blue', label: 'Kék', dot: 'bg-sky-500' },
  { id: 'red', label: 'Piros', dot: 'bg-red-600' },
  { id: 'black', label: 'Fekete', dot: 'bg-slate-900' },
];

const HUT_FILTERS: { id: 'all' | '1' | '2' | '3'; label: string }[] = [
  { id: 'all', label: 'Összes hely' },
  { id: '1', label: '€ Kedvező' },
  { id: '2', label: '€€ Közép' },
  { id: '3', label: '€€€ Prémium' },
];

function StatusBadge({ open }: { open: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold ${
        open ? 'border-green-200 bg-green-50 text-green-700' : 'border-rose-200 bg-rose-50 text-rose-700'
      }`}
    >
      <span className={`h-2 w-2 rounded-full ${open ? 'animate-pulse bg-green-500' : 'bg-rose-500'}`} />
      {open ? 'Nyitva' : 'Zárva'}
    </span>
  );
}

function PriceBadge({ level, label }: { level: 1 | 2 | 3; label: string }) {
  const styles = {
    1: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    2: 'border-amber-200 bg-amber-50 text-amber-700',
    3: 'border-rose-200 bg-rose-50 text-rose-700',
  } as const;
  return <span className={`rounded-full border px-2.5 py-1 text-[11px] font-bold ${styles[level]}`}>{label}</span>;
}

export default function Lexicon() {
  const [sector, setSector] = useState<LexiconSectorId>('folgaria');
  const [tab, setTab] = useState<LexiconTab>('pistes');
  const [search, setSearch] = useState('');
  const [colorFilter, setColorFilter] = useState<'all' | LexiconPisteColor>('all');
  const [hutFilter, setHutFilter] = useState<'all' | '1' | '2' | '3'>('all');
  const [detail, setDetail] = useState<
    { kind: 'piste'; id: string } | { kind: 'lift'; id: string } | { kind: 'hut'; id: string } | null
  >(null);

  const pistes = LEXICON_PISTES[sector];
  const lifts = LEXICON_LIFTS[sector];
  const huts = LEXICON_HUTS[sector];

  const filteredPistes = useMemo(() => {
    const query = search.trim().toLowerCase();
    return pistes.filter((piste) => {
      const matchesSearch =
        !query || piste.name.toLowerCase().includes(query) || piste.id.toLowerCase().includes(query);
      const matchesColor = colorFilter === 'all' || piste.color === colorFilter;
      return matchesSearch && matchesColor;
    });
  }, [pistes, search, colorFilter]);

  const filteredLifts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return lifts.filter(
      (lift) => !query || lift.name.toLowerCase().includes(query) || lift.type.toLowerCase().includes(query),
    );
  }, [lifts, search]);

  const filteredHuts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return huts.filter((hut) => {
      const matchesPrice = hutFilter === 'all' || String(hut.priceLevel) === hutFilter;
      if (!matchesPrice) return false;
      if (!query) return true;
      return [hut.name, hut.location, hut.type, hut.specialties, hut.payment, hut.hours, hut.drinks.join(' ')]
        .join(' ')
        .toLowerCase()
        .includes(query);
    });
  }, [huts, search, hutFilter]);

  const totalElevation = filteredPistes.reduce((sum, piste) => sum + piste.elevation, 0);

  const changeTab = (next: LexiconTab) => {
    setTab(next);
    setSearch('');
  };

  const selectedPiste = detail?.kind === 'piste' ? pistes.find((p) => p.id === detail.id) : undefined;
  const selectedLift = detail?.kind === 'lift' ? lifts.find((l) => l.id === detail.id) : undefined;
  const selectedHut = detail?.kind === 'hut' ? huts.find((h) => h.id === detail.id) : undefined;

  return (
    <div className="flex flex-1 flex-col">
      <header className="bg-gradient-to-br from-sky-600 to-sky-800 px-4 pb-5 pt-6 text-white">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5" aria-hidden="true" />
          <h1 className="text-xl font-extrabold tracking-tight">Alpe Cimbra Lexikon</h1>
        </div>
        <p className="mt-1 text-sm text-sky-100">Pályák, felvonók és hütték egy helyen.</p>

        <div className="mt-4 flex rounded-xl border border-white/25 bg-white/15 p-1">
          {LEXICON_SECTORS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSector(item.id);
                setSearch('');
                setColorFilter('all');
                setHutFilter('all');
              }}
              className={`flex-1 rounded-lg px-2 py-2 text-sm font-bold transition ${
                sector === item.id ? 'bg-white text-sky-800 shadow' : 'text-white/85 hover:bg-white/10'
              }`}
            >
              {item.emoji} {item.name} ({LEXICON_PISTES[item.id].length} pálya)
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-3 gap-1 border-b border-slate-200 bg-slate-100 p-1.5">
        {(
          [
            { id: 'pistes', label: `Pályák (${pistes.length})`, icon: null },
            { id: 'lifts', label: `Felvonók (${lifts.length})`, icon: CableCar },
            { id: 'huts', label: `Hütték (${huts.length})`, icon: UtensilsCrossed },
          ] as const
        ).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => changeTab(id)}
            className={`flex items-center justify-center gap-1.5 rounded-lg px-1 py-2 text-xs font-bold transition ${
              tab === id ? 'bg-white text-sky-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
            {label}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3 border-b border-slate-200 bg-white px-4 py-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={
              tab === 'pistes' ? 'Keresés pályaszám vagy név szerint...' : tab === 'lifts' ? 'Keresés felvonó szerint...' : 'Keresés név, ételek, italok szerint...'
            }
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-500 focus:border-sky-500 focus:bg-white"
          />
        </div>

        {tab === 'pistes' && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            {COLOR_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setColorFilter(filter.id)}
                className={`flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  colorFilter === filter.id
                    ? 'border-sky-600 bg-sky-600 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {filter.dot && <span className={`h-2.5 w-2.5 rounded-full ${filter.dot}`} aria-hidden="true" />}
                {filter.label}
              </button>
            ))}
          </div>
        )}

        {tab === 'huts' && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            {HUT_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setHutFilter(filter.id)}
                className={`whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  hutFilter === filter.id
                    ? 'border-sky-600 bg-sky-600 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        )}

        {tab === 'pistes' && (
          <p className="text-xs font-medium text-slate-500">
            Szűrt pályák szintkülönbsége összesen: <span className="font-bold text-slate-900">{totalElevation} m</span>
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 bg-slate-50 p-4 min-[480px]:grid-cols-2">
        {tab === 'pistes' &&
          (filteredPistes.length === 0 ? (
            <p className="col-span-full py-12 text-center text-sm text-slate-500">
              Nincs a keresésnek megfelelő pálya.
            </p>
          ) : (
            filteredPistes.map((piste) => (
              <button
                key={piste.id}
                type="button"
                onClick={() => setDetail({ kind: 'piste', id: piste.id })}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-sky-400 hover:shadow-md active:scale-[0.99]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="flex items-center gap-2 text-sm font-extrabold text-sky-800">
                      <span className={`h-3.5 w-3.5 shrink-0 rounded-full ${COLOR_BADGE[piste.color].dot}`} aria-hidden="true" />
                      {piste.id}. {piste.name}
                    </span>
                    <span
                      className={`whitespace-nowrap rounded-md border px-2 py-0.5 text-[10px] font-bold ${
                        piste.snow
                          ? 'border-sky-200 bg-sky-50 text-sky-700'
                          : 'border-green-200 bg-green-50 text-green-700'
                      }`}
                    >
                      {piste.snow ? '❄️ Hóágyúzott' : '🌲 Természetes hó'}
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl bg-slate-50 p-2 text-center ring-1 ring-slate-100">
                    <div>
                      <span className="block text-[10px] font-medium text-slate-500">Hossz</span>
                      <span className="block text-xs font-bold text-slate-900">{piste.length} m</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-medium text-slate-500">Szint</span>
                      <span className="block text-xs font-bold text-slate-900">{piste.elevation} m</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-medium text-slate-500">Lejtés</span>
                      <span className="block text-xs font-bold text-slate-900">{piste.slope}%</span>
                    </div>
                  </div>
                  <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-slate-600">{piste.profile}</p>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-400 to-red-500"
                    style={{ width: `${Math.min(piste.slope * 2, 100)}%` }}
                  />
                </div>
              </button>
            ))
          ))}

        {tab === 'lifts' &&
          (filteredLifts.length === 0 ? (
            <p className="col-span-full py-12 text-center text-sm text-slate-500">
              Nincs a keresésnek megfelelő felvonó.
            </p>
          ) : (
            filteredLifts.map((lift) => (
              <button
                key={lift.id}
                type="button"
                onClick={() => setDetail({ kind: 'lift', id: lift.id })}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-sky-400 hover:shadow-md active:scale-[0.99]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="flex items-center gap-2 text-sm font-extrabold text-sky-800">
                      <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-violet-500" aria-hidden="true" />
                      {lift.id}: {lift.name}
                    </span>
                    <StatusBadge open={isLiftOpenNow()} />
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-1.5 rounded-xl bg-slate-50 p-2 text-center ring-1 ring-slate-100">
                    <div>
                      <span className="block text-[10px] font-medium text-slate-500">Típus</span>
                      <span className="block text-xs font-bold text-slate-900">{lift.type}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-medium text-slate-500">Kapacitás</span>
                      <span className="block text-xs font-bold text-slate-900">{lift.capacity}</span>
                    </div>
                  </div>
                  <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-slate-600">{lift.profile}</p>
                </div>
                <span className="text-xs font-semibold text-sky-700">Részletek →</span>
              </button>
            ))
          ))}

        {tab === 'huts' &&
          (filteredHuts.length === 0 ? (
            <p className="col-span-full py-12 text-center text-sm text-slate-500">
              Nincs a keresésnek megfelelő hütte vagy étterem.
            </p>
          ) : (
            filteredHuts.map((hut) => (
              <button
                key={hut.id}
                type="button"
                onClick={() => setDetail({ kind: 'hut', id: hut.id })}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-sky-400 hover:shadow-md active:scale-[0.99]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="flex items-center gap-2 text-sm font-extrabold text-sky-800">
                      <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-amber-500" aria-hidden="true" />
                      {hut.name}
                    </span>
                    <StatusBadge open={isHutOpenNow(hut.hours)} />
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full border border-orange-200 bg-white px-2 py-0.5 text-[11px] font-bold text-orange-700">
                      ⭐ {hut.rating} ({hut.reviewsCount})
                    </span>
                    <PriceBadge level={hut.priceLevel} label={hut.priceLabel} />
                    <span className="rounded-full border border-fuchsia-200 bg-fuchsia-50 px-2 py-0.5 text-[11px] font-bold text-fuchsia-700">
                      {hut.restroomBadge}
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] font-semibold text-blue-700">{hut.hours}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {hut.drinks.map((drink) => (
                      <span key={drink} className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                        {drink}
                      </span>
                    ))}
                  </div>
                  <p className="mt-2 text-xs font-semibold text-slate-800">{hut.specialties}</p>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">{hut.profile}</p>
                </div>
                <span className="text-xs font-semibold text-sky-700">Étlap & mosdó info →</span>
              </button>
            ))
          ))}
      </div>

      {selectedPiste && <LexiconDetailModal target={{ kind: 'piste', piste: selectedPiste }} onClose={() => setDetail(null)} />}
      {selectedLift && <LexiconDetailModal target={{ kind: 'lift', lift: selectedLift }} onClose={() => setDetail(null)} />}
      {selectedHut && <LexiconDetailModal target={{ kind: 'hut', hut: selectedHut }} onClose={() => setDetail(null)} />}
    </div>
  );
}
