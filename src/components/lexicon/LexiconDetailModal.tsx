import { X } from 'lucide-react';
import { DIFFICULTY_META } from '@/data/skiArea';
import type { LexiconHut, LexiconLift, LexiconPiste } from '@/data/lexicon';
import { isHutOpenNow, isLiftOpenNow } from '@/data/lexicon';

type DetailTarget =
  | { kind: 'piste'; piste: LexiconPiste }
  | { kind: 'lift'; lift: LexiconLift }
  | { kind: 'hut'; hut: LexiconHut };

interface LexiconDetailModalProps {
  target: DetailTarget;
  onClose: () => void;
}

function StatusBadge({ open }: { open: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold ${
        open ? 'border-green-200 bg-green-50 text-green-700' : 'border-rose-200 bg-rose-50 text-rose-700'
      }`}
    >
      <span className={`h-2 w-2 rounded-full ${open ? 'bg-green-500' : 'bg-rose-500'}`} />
      {open ? 'Nyitva' : 'Zárva'}
    </span>
  );
}

function DetailStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-slate-50 px-2 py-2.5 text-center ring-1 ring-slate-100">
      <span className="block text-[11px] font-medium text-slate-500">{label}</span>
      <span className="block text-sm font-bold text-slate-900">{value}</span>
    </div>
  );
}

function ModalSection({
  title,
  tone = 'default',
  children,
}: {
  title: string;
  tone?: 'default' | 'tip' | 'menu' | 'hygiene';
  children: React.ReactNode;
}) {
  const tones = {
    default: 'border-slate-200 bg-slate-50',
    tip: 'border-green-200 bg-green-50',
    menu: 'border-blue-200 bg-blue-50',
    hygiene: 'border-fuchsia-200 bg-fuchsia-50',
  } as const;
  const titleTones = {
    default: 'text-sky-700',
    tip: 'text-green-700',
    menu: 'text-blue-700',
    hygiene: 'text-fuchsia-700',
  } as const;
  return (
    <div className={`rounded-2xl border p-4 ${tones[tone]}`}>
      <h4 className={`mb-2 text-xs font-bold uppercase tracking-wider ${titleTones[tone]}`}>{title}</h4>
      <div className="whitespace-pre-line text-sm leading-relaxed text-slate-800">{children}</div>
    </div>
  );
}

export default function LexiconDetailModal({ target, onClose }: LexiconDetailModalProps) {
  const header = (() => {
    if (target.kind === 'piste') {
      const { piste } = target;
      return {
        title: `${piste.id}. ${piste.name}`,
        subtitle: `${DIFFICULTY_META[piste.color].label} pálya`,
        dotClass:
          piste.color === 'blue' ? 'bg-sky-500' : piste.color === 'red' ? 'bg-red-600' : 'bg-slate-900',
      };
    }
    if (target.kind === 'lift') {
      return { title: `${target.lift.id}: ${target.lift.name}`, subtitle: 'Felvonó / lift', dotClass: 'bg-violet-500' };
    }
    return { title: target.hut.name, subtitle: `Vendéglátóhely • ${target.hut.priceLabel}`, dotClass: 'bg-amber-500' };
  })();

  const stats = (() => {
    if (target.kind === 'piste') {
      const { piste } = target;
      return [
        { label: 'Hossz', value: `${piste.length} m` },
        { label: 'Szintkülönbség', value: `${piste.elevation} m` },
        { label: 'Átl. lejtés', value: `${piste.slope}%` },
      ];
    }
    if (target.kind === 'lift') {
      return [
        { label: 'Típus', value: target.lift.type },
        { label: 'Hosszúság', value: `${target.lift.length} m` },
        { label: 'Kapacitás', value: target.lift.capacity },
      ];
    }
    return [
      { label: 'Helyszín', value: target.hut.location },
      { label: 'Típus', value: target.hut.type },
      { label: 'Értékelés', value: `⭐ ${target.hut.rating} / 5` },
    ];
  })();

  const openStatus = target.kind === 'hut' ? isHutOpenNow(target.hut.hours) : isLiftOpenNow();

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-sm min-[480px]:items-center min-[480px]:p-4" onClick={onClose}>
      <div
        className="flex max-h-[92vh] w-full max-w-[520px] flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl min-[480px]:rounded-3xl"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={header.title}
      >
        <div className="relative border-b border-slate-100 bg-white px-5 pb-4 pt-5">
          <button
            type="button"
            onClick={onClose}
            aria-label="Bezárás"
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 hover:text-slate-900"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
          <div className="flex items-center gap-3 pr-10">
            <span className={`h-4 w-4 shrink-0 rounded-full ${header.dotClass}`} aria-hidden="true" />
            <div className="min-w-0">
              <h3 className="truncate text-lg font-extrabold text-slate-900">{header.title}</h3>
              <p className="truncate text-xs font-medium text-slate-500">{header.subtitle}</p>
            </div>
          </div>
          <div className="mt-3">
            <StatusBadge open={openStatus} />
          </div>
        </div>

        <div className="flex flex-col gap-4 overflow-y-auto p-5">
          <div className="grid grid-cols-3 gap-2">
            {stats.map((stat) => (
              <DetailStat key={stat.label} label={stat.label} value={stat.value} />
            ))}
          </div>

          {target.kind === 'piste' && (
            <>
              <ModalSection title="Leírás és karakterisztika">{target.piste.profile}</ModalSection>
              <ModalSection title={`Érdekesség és hóellátottság: ${target.piste.snow ? '❄️ Hóágyúzott' : '🌲 Természetes hófüggő'}`} tone="tip">
                {target.piste.tip}
              </ModalSection>
              <ModalSection title="Becsült menetidő">{target.piste.time}</ModalSection>
            </>
          )}

          {target.kind === 'lift' && (
            <>
              <ModalSection title="Leírás és működés">{target.lift.profile}</ModalSection>
              <ModalSection title="Helyi tipp" tone="tip">
                {target.lift.tip}
              </ModalSection>
              <ModalSection title="Üzemelés és kapacitás">
                {`⚡ Szállítási kapacitás: ${target.lift.capacity}\n🕒 A felvonók nyitvatartása: 08:00 – 17:00`}
              </ModalSection>
            </>
          )}

          {target.kind === 'hut' && (
            <>
              <ModalSection title="Bemutatás és hangulat">{target.hut.profile}</ModalSection>
              <ModalSection title="Részletes mosdó & higiénia információ" tone="hygiene">
                {target.hut.restroom}
              </ModalSection>
              <ModalSection title={`Étlap és itallap (${target.hut.priceLabel})`} tone="menu">
                {`${target.hut.menuDetails}\n\n${target.hut.priceDetail}`}
              </ModalSection>
              <ModalSection title="Praktikus infók" tone="tip">
                {`${target.hut.tip}\n\n🕒 ${target.hut.hours}\n\n${target.hut.payment}\n\n${target.hut.access}\n\n${target.hut.terrace}`}
              </ModalSection>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
