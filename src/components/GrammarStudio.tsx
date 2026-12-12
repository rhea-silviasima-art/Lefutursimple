import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { PRONOUNS, PronounKey, VERB_MODELS } from '../data/worksheetData';
import { isSpeechSupported, speakFrench } from '../utils/speech';

interface GrammarStudioProps {
  cesMode: boolean;
}

export function GrammarStudio({ cesMode }: GrammarStudioProps) {
  const [categoryFilter, setCategoryFilter] = useState<'toate' | 'regulat' | 'neregulat'>('toate');
  const [selectedVerbId, setSelectedVerbId] = useState<string>('planter');
  const [selectedPronoun, setSelectedPronoun] = useState<PronounKey>('nous');

  const visibleVerbs = VERB_MODELS.filter((verb) =>
    categoryFilter === 'toate' ? true : verb.category === categoryFilter
  );

  const activeVerb =
    VERB_MODELS.find((v) => v.id === selectedVerbId) ?? visibleVerbs[0] ?? VERB_MODELS[0];
  const activePronoun = PRONOUNS.find((p) => p.key === selectedPronoun) ?? PRONOUNS[0];

  const getPronounDisplay = (pronounKey: PronounKey, startsWithVowel?: boolean) => {
    const p = PRONOUNS.find((item) => item.key === pronounKey)!;
    if (p.key === 'je' && startsWithVowel && p.elidedLabel) {
      return p.elidedLabel;
    }
    return p.label;
  };

  const fullConjugatedForm = `${activeVerb.stem}${activePronoun.ending}`;
  const pronounForSpeech =
    activePronoun.key === 'il'
      ? 'il'
      : activePronoun.key === 'ils'
      ? 'ils'
      : getPronounDisplay(activePronoun.key, activeVerb.startsWithVowel);

  const spokenPhrase =
    pronounForSpeech === "j'"
      ? `j'${fullConjugatedForm}`
      : `${pronounForSpeech} ${fullConjugatedForm}`;

  const speechAvailable = isSpeechSupported();

  const handleCategoryChange = (next: 'toate' | 'regulat' | 'neregulat') => {
    setCategoryFilter(next);
    const matching = VERB_MODELS.filter((v) => (next === 'toate' ? true : v.category === next));
    if (matching.length > 0 && !matching.some((v) => v.id === selectedVerbId)) {
      setSelectedVerbId(matching[0].id);
    }
  };

  return (
    <section
      id="ghid-vizual"
      className="rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[var(--border-hairline)] pb-5">
        <div>
          <p className="text-xs font-semibold text-[#0f766e]">
            Sprijin vizual interactiv · Codare pe culori
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] mt-1">
            Cum formăm Le Futur Simple?
          </h2>
          <p className="text-sm text-[var(--text-muted)] mt-1 max-w-2xl">
            Formula este mereu aceeași:{' '}
            <span className="inline-block rounded px-2 py-0.5 font-semibold bg-[#dbeafe] text-[#1e3a8a]">
              Radical
            </span>{' '}
            +{' '}
            <span className="inline-block rounded px-2 py-0.5 font-semibold bg-[#dcfce7] text-[#065f46]">
              Terminație
            </span>
            . Selectează un verb și un pronume pentru a vedea îmbinarea în timp real.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filtrează tipul de verbe"
          className="inline-flex items-center gap-1 rounded-lg bg-[var(--bg-subtle)] p-1 self-start sm:self-auto"
        >
          {(
            [
              { id: 'toate', label: 'Toate verbele' },
              { id: 'regulat', label: 'Regulate' },
              { id: 'neregulat', label: 'Neregulate' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleCategoryChange(tab.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                categoryFilter === tab.id
                  ? 'bg-[var(--bg-surface)] text-[#1e40af] shadow-sm'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Selector verbe */}
      <div className="mt-5">
        <p className="text-xs font-semibold text-[var(--text-muted)] mb-2">
          1. Alege verbul (infinitiv):
        </p>
        <div className="flex flex-wrap gap-2">
          {visibleVerbs.map((verb) => {
            const isActive = verb.id === activeVerb.id;
            return (
              <button
                key={verb.id}
                type="button"
                onClick={() => setSelectedVerbId(verb.id)}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#1e40af] text-white border-[#1e40af]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)] hover:border-[#1e40af]/50'
                }`}
              >
                {verb.infinitive}{' '}
                <span className={`text-xs font-normal ${isActive ? 'text-blue-100' : 'text-[var(--text-muted)]'}`}>
                  ({verb.meaningRo})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Zona interactiva 2 coloane: Constructia + Tabel conjugare */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Stanga: Formula & Exemplul */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-xl bg-[var(--bg-subtle)] p-5">
          <div>
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <span className="text-xs font-semibold text-[var(--text-muted)]">
                Tip verb: <strong className="text-[var(--text-primary)]">{activeVerb.category === 'regulat' ? 'Regulat' : 'Neregulat'}</strong>
              </span>
              {speechAvailable && (
                <button
                  type="button"
                  onClick={() => speakFrench(spokenPhrase, cesMode)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-xs font-semibold text-[#1e40af] hover:bg-[#eff6ff] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Ascultă forma
                </button>
              )}
            </div>

            <p className="text-sm text-[var(--text-muted)] mt-2">{activeVerb.groupNoteRo}</p>

            {/* Formula vizuală mare */}
            <div className="mt-5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-lg sm:text-2xl font-bold">
                <span className="text-[var(--text-muted)] font-semibold text-base sm:text-lg">
                  {getPronounDisplay(activePronoun.key, activeVerb.startsWithVowel)}
                </span>

                <span className="inline-flex flex-col items-center">
                  <span className="rounded-md bg-[#dbeafe] text-[#1e3a8a] px-3 py-1 font-mono-tabular">
                    {activeVerb.stem}
                  </span>
                  <span className="text-[11px] font-medium text-[#1e3a8a] mt-1">Radical</span>
                </span>

                <span className="text-[var(--text-muted)]">+</span>

                <span className="inline-flex flex-col items-center">
                  <span className="rounded-md bg-[#dcfce7] text-[#065f46] px-3 py-1 font-mono-tabular">
                    -{activePronoun.ending}
                  </span>
                  <span className="text-[11px] font-medium text-[#065f46] mt-1">Terminație</span>
                </span>

                <span className="text-[var(--text-muted)]">=</span>

                <span className="inline-flex flex-col items-center">
                  <span className="rounded-md bg-[#eff6ff] border border-[#bfdbfe] px-3.5 py-1 text-[#0f172a]">
                    <span className="text-[#1e3a8a]">{activeVerb.stem}</span>
                    <span className="text-[#065f46] underline decoration-2 underline-offset-4">
                      {activePronoun.ending}
                    </span>
                  </span>
                  <span className="text-[11px] font-medium text-[var(--text-muted)] mt-1">
                    {activePronoun.romanianPronoun} ({activeVerb.meaningRo})
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Exemplu contextualizat Des ados engagés */}
          <div className="mt-5 pt-4 border-t border-[var(--border-hairline)]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#0f766e]">
                  Exemplu în context ecologic
                </p>
                <p className="text-base font-semibold text-[var(--text-primary)] mt-1">
                  „{activeVerb.exampleFr}”
                </p>
                <p className="text-sm text-[var(--text-muted)] mt-0.5">
                  {activeVerb.exampleRo}
                </p>
              </div>
              {speechAvailable && (
                <button
                  type="button"
                  onClick={() => speakFrench(activeVerb.exampleFr, cesMode)}
                  aria-label="Ascultă exemplul în franceză"
                  className="p-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[#0f766e] hover:bg-[#f0fdfa] transition-colors shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Dreapta: Tabel interactiv toate persoanele */}
        <div className="lg:col-span-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-[var(--text-muted)] mb-3">
              2. Alege persoana (clic pentru a selecta):
            </p>
            <div className="divide-y divide-[var(--border-hairline)]">
              {PRONOUNS.map((p) => {
                const isSelected = p.key === activePronoun.key;
                const pronounLabel = getPronounDisplay(p.key, activeVerb.startsWithVowel);
                const conjugated = `${activeVerb.stem}${p.ending}`;
                const phrase = pronounLabel === "j'" ? `j'${conjugated}` : `${p.key === 'il' ? 'il' : p.key === 'ils' ? 'ils' : pronounLabel} ${conjugated}`;
                return (
                  <button
                    key={p.key}
                    type="button"
                    onClick={() => {
                      setSelectedPronoun(p.key);
                      if (speechAvailable) speakFrench(phrase, cesMode);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#eff6ff] text-[#0f172a]'
                        : 'hover:bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                    }`}
                  >
                    <span className="text-sm font-medium text-[var(--text-muted)]">
                      {pronounLabel}
                    </span>
                    <span className="text-base font-bold font-mono-tabular">
                      <span className="text-[#1e3a8a]">{activeVerb.stem}</span>
                      <span className="text-[#065f46]">{p.ending}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          <p className="text-xs text-[var(--text-muted)] mt-3 pt-3 border-t border-[var(--border-hairline)]">
            Reține: terminațiile (<span className="font-semibold text-[#065f46]">-ai, -as, -a, -ons, -ez, -ont</span>) sunt identice pentru toate verbele din limba franceză!
          </p>
        </div>
      </div>
    </section>
  );
}
