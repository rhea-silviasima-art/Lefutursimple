import {
  CONFIDENCE_OPTIONS,
  ConfidenceLevel,
  REFLECTION_CRITERIA,
} from '../data/worksheetData';

export interface ReflectionState {
  ratings: Record<string, ConfidenceLevel>;
  easiestNote: string;
  toPracticeNote: string;
}

interface ReflectionSectionProps {
  reflection: ReflectionState;
  onUpdateRating: (id: string, level: ConfidenceLevel) => void;
  onUpdateNote: (field: 'easiestNote' | 'toPracticeNote', value: string) => void;
}

export function ReflectionSection({
  reflection,
  onUpdateRating,
  onUpdateNote,
}: ReflectionSectionProps) {
  return (
    <section
      id="auto-reflectie"
      className="rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7"
    >
      <div className="border-b border-[var(--border-hairline)] pb-4">
        <p className="text-xs font-semibold text-[#1e40af]">
          Secțiunea 5 · Auto-evaluare și reflecție metacognitivă
        </p>
        <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] mt-0.5">
          Cum mă evaluez după această fișă?
        </h2>
        <p className="text-sm text-[var(--text-muted)] mt-1">
          Alege nivelul care descrie cel mai bine cât de sigur ești pe fiecare competență.
        </p>
      </div>

      <div className="mt-5 divide-y divide-[var(--border-hairline)]">
        {REFLECTION_CRITERIA.map((criterion, idx) => {
          const current = reflection.ratings[criterion.id] ?? '';
          return (
            <div
              key={criterion.id}
              className="py-4 first:pt-0 last:pb-0 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
            >
              <div className="max-w-xl">
                <p className="text-sm font-bold text-[var(--text-primary)]">
                  <span className="font-mono-tabular text-[#1e40af] mr-2">
                    {idx + 1}.
                  </span>
                  {criterion.statementRo}
                </p>
                <p className="text-xs text-[var(--text-muted)] mt-1">
                  {criterion.detailRo}
                </p>
              </div>

              <div
                role="group"
                aria-label={`Autoevaluare pentru ${criterion.statementRo}`}
                className="flex flex-wrap gap-2 shrink-0"
              >
                {CONFIDENCE_OPTIONS.map((opt) => {
                  const isSelected = current === opt.value;
                  let activeClass =
                    'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]';
                  if (isSelected && opt.value === 'needs-practice') {
                    activeClass = 'border-[#d97706] bg-[#fffbeb] text-[#92400e]';
                  } else if (isSelected && opt.value === 'with-support') {
                    activeClass = 'border-[#1e40af] bg-[#eff6ff] text-[#1e3a8a]';
                  } else if (isSelected && opt.value === 'mastered') {
                    activeClass = 'border-[#0f766e] bg-[#f0fdfa] text-[#065f46]';
                  }

                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => onUpdateRating(criterion.id, opt.value)}
                      className={`px-3 py-2 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${activeClass}`}
                    >
                      {opt.labelRo}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 pt-5 border-t border-[var(--border-hairline)]">
        <div>
          <label
            htmlFor="reflection-easiest"
            className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
          >
            Ce mi s-a părut cel mai ușor astăzi?
          </label>
          <textarea
            id="reflection-easiest"
            rows={2}
            value={reflection.easiestNote}
            onChange={(e) => onUpdateNote('easiestNote', e.target.value)}
            placeholder="Ex.: Mi-a fost ușor să adaug terminațiile la verbele regulate..."
            className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#1e40af] focus:ring-2 focus:ring-[#1e40af]/20"
          />
        </div>

        <div>
          <label
            htmlFor="reflection-practice"
            className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
          >
            Ce vreau să mai exersez acasă sau la oră?
          </label>
          <textarea
            id="reflection-practice"
            rows={2}
            value={reflection.toPracticeNote}
            onChange={(e) => onUpdateNote('toPracticeNote', e.target.value)}
            placeholder="Ex.: Radicalele neregulate de la être, avoir și faire..."
            className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#1e40af] focus:ring-2 focus:ring-[#1e40af]/20"
          />
        </div>
      </div>
    </section>
  );
}
