import { useRef, useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, Volume2, XCircle } from 'lucide-react';
import {
  ECO_PROMPTS,
  ECO_WORD_BANK,
  EX1_ITEMS,
  EX2_ITEMS,
  EX3_ITEMS,
  FRENCH_ACCENTS,
} from '../data/worksheetData';
import { isSpeechSupported, normalizeFrenchAnswer, speakFrench } from '../utils/speech';

export interface WorksheetAnswers {
  ex1: Record<string, string>;
  ex2: Record<string, string>;
  ex3: Record<string, string>;
  ex4: Record<string, string>;
}

interface ExercisesSectionProps {
  answers: WorksheetAnswers;
  cesMode: boolean;
  ex1Checked: boolean;
  ex2Checked: boolean;
  ex3Checked: boolean;
  onUpdateEx1: (id: string, value: string) => void;
  onUpdateEx2: (id: string, value: string) => void;
  onUpdateEx3: (id: string, value: string) => void;
  onUpdateEx4: (id: string, value: string) => void;
  onCheckEx1: () => void;
  onResetEx1: () => void;
  onCheckEx2: () => void;
  onResetEx2: () => void;
  onCheckEx3: () => void;
  onResetEx3: () => void;
}

type ActiveTarget =
  | { section: 'ex2'; id: string }
  | { section: 'ex3'; id: string }
  | { section: 'ex4'; id: string }
  | null;

const FUTURE_PATTERN =
  /\b([a-zàâäéèêëîïôöùûüç']+(?:rai|ras|ra|rons|rez|ront))\b/i;

export function ExercisesSection({
  answers,
  cesMode,
  ex1Checked,
  ex2Checked,
  ex3Checked,
  onUpdateEx1,
  onUpdateEx2,
  onUpdateEx3,
  onUpdateEx4,
  onCheckEx1,
  onResetEx1,
  onCheckEx2,
  onResetEx2,
  onCheckEx3,
  onResetEx3,
}: ExercisesSectionProps) {
  const [activeTarget, setActiveTarget] = useState<ActiveTarget>(null);
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [openEcoExamples, setOpenEcoExamples] = useState<Record<string, boolean>>({});
  const inputRefs = useRef<Record<string, HTMLInputElement | HTMLTextAreaElement | null>>({});

  const speechAvailable = isSpeechSupported();

  const toggleHint = (id: string) => {
    setOpenHints((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const insertTextAtCursor = (textToInsert: string, fallbackSection?: 'ex4') => {
    let target = activeTarget;
    if (!target && fallbackSection === 'ex4') {
      const firstPrompt = ECO_PROMPTS[0].id;
      target = { section: 'ex4', id: firstPrompt };
    }
    if (!target) return;

    const refKey = `${target.section}-${target.id}`;
    const el = inputRefs.current[refKey];
    const currentValue =
      target.section === 'ex2'
        ? answers.ex2[target.id] ?? ''
        : target.section === 'ex3'
        ? answers.ex3[target.id] ?? ''
        : answers.ex4[target.id] ?? '';

    const start = el?.selectionStart ?? currentValue.length;
    const end = el?.selectionEnd ?? currentValue.length;

    const needsLeadingSpace =
      textToInsert.length > 1 &&
      start > 0 &&
      !/\s/.test(currentValue[start - 1] ?? '');

    const insertion = needsLeadingSpace ? ` ${textToInsert}` : textToInsert;
    const nextValue =
      currentValue.slice(0, start) + insertion + currentValue.slice(end);

    if (target.section === 'ex2') onUpdateEx2(target.id, nextValue);
    if (target.section === 'ex3') onUpdateEx3(target.id, nextValue);
    if (target.section === 'ex4') onUpdateEx4(target.id, nextValue);

    requestAnimationFrame(() => {
      if (el) {
        el.focus();
        const cursorPos = start + insertion.length;
        el.setSelectionRange(cursorPos, cursorPos);
      }
    });
  };

  const ex1Score = EX1_ITEMS.filter(
    (item) => answers.ex1[item.id] === item.correctAnswer
  ).length;

  const ex2Score = EX2_ITEMS.filter((item) =>
    item.acceptedAnswers
      .map(normalizeFrenchAnswer)
      .includes(normalizeFrenchAnswer(answers.ex2[item.id] ?? ''))
  ).length;

  const ex3Score = EX3_ITEMS.filter((item) =>
    item.acceptedAnswers
      .map(normalizeFrenchAnswer)
      .includes(normalizeFrenchAnswer(answers.ex3[item.id] ?? ''))
  ).length;

  return (
    <div className="space-y-6">
      {/* Exercițiul 1 */}
      <section
        id="exercitii"
        className="rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
          <div>
            <p className="text-xs font-semibold text-[#1e40af]">
              Exercițiul 1 · Recunoaștere (6 itemi)
            </p>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] mt-0.5">
              Alege forma corectă la Le Futur Simple
            </h2>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {ex1Checked && (
              <span className="text-sm font-bold font-mono-tabular text-[#0f766e] mr-2">
                Scor: {ex1Score} / {EX1_ITEMS.length}
              </span>
            )}
            <button
              type="button"
              onClick={onCheckEx1}
              className="px-4 py-2 rounded-lg bg-[#1e40af] text-white text-xs font-semibold hover:bg-[#1e3a8a] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Verifică ex. 1
            </button>
            <button
              type="button"
              onClick={onResetEx1}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Resetează
            </button>
          </div>
        </div>

        <div className="mt-5 divide-y divide-[var(--border-hairline)]">
          {EX1_ITEMS.map((item, idx) => {
            const selected = answers.ex1[item.id] ?? '';
            const isCorrect = selected === item.correctAnswer;
            const fullSentence = `${item.sentenceBefore}${selected || item.correctAnswer}${item.sentenceAfter}`;

            return (
              <div key={item.id} className="py-4 first:pt-0 last:pb-0">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-base font-medium text-[var(--text-primary)]">
                    <span className="font-mono-tabular font-bold text-[#1e40af] mr-2">
                      {idx + 1}.
                    </span>
                    {item.sentenceBefore}
                    <span className="inline-block min-w-[90px] border-b-2 border-[#1e40af]/40 px-2 text-center font-bold text-[#1e40af]">
                      {selected || '...'}
                    </span>
                    {item.sentenceAfter}{' '}
                    <span className="text-sm text-[var(--text-muted)]">({item.infinitive})</span>
                  </p>

                  {speechAvailable && (
                    <button
                      type="button"
                      onClick={() => speakFrench(fullSentence, cesMode)}
                      aria-label={`Ascultă propoziția ${idx + 1}`}
                      className="p-2 rounded-lg border border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[#1e40af] hover:bg-[var(--bg-subtle)] transition-colors shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {item.options.map((opt) => {
                    const isPicked = selected === opt;
                    const showCorrectState = ex1Checked && opt === item.correctAnswer;
                    const showWrongPicked = ex1Checked && isPicked && !isCorrect;

                    let btnStyle =
                      'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[#1e40af]/60';
                    if (showCorrectState) {
                      btnStyle = 'border-[#0f766e] bg-[#f0fdfa] text-[#065f46]';
                    } else if (showWrongPicked) {
                      btnStyle = 'border-[#dc2626] bg-[#fef2f2] text-[#991b1b]';
                    } else if (isPicked) {
                      btnStyle = 'border-[#1e40af] bg-[#eff6ff] text-[#1e3a8a]';
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        aria-pressed={isPicked}
                        onClick={() => onUpdateEx1(item.id, opt)}
                        className={`px-4 py-2 rounded-lg border text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${btnStyle}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {ex1Checked && (
                  <div className="mt-3 flex items-start gap-2 text-sm">
                    {isCorrect ? (
                      <CheckCircle2
                        className="w-4 h-4 text-[#0f766e] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="w-4 h-4 text-[#dc2626] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <div>
                      <span
                        className={`font-bold mr-2 ${
                          isCorrect ? 'text-[#065f46]' : 'text-[#991b1b]'
                        }`}
                      >
                        {isCorrect
                          ? 'Corect'
                          : selected
                          ? `Incorect — răspuns corect: ${item.correctAnswer}`
                          : `Necompletat — răspuns corect: ${item.correctAnswer}`}
                      </span>
                      <span className="text-[var(--text-muted)]">
                        {item.explanationRo} ({item.translationRo})
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bara de ajutor pentru diacritice franceze (pentru Ex. 2, 3, 4) */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-semibold text-[var(--text-muted)]">
          Tastatură rapidă accente franceze (dă clic într-o căsuță, apoi apasă caracterul):
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {FRENCH_ACCENTS.map((char) => (
            <button
              key={char}
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                insertTextAtCursor(char);
              }}
              className="w-9 h-9 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-sm font-bold text-[var(--text-primary)] hover:bg-[#eff6ff] hover:border-[#1e40af] hover:text-[#1e40af] transition-colors cursor-pointer"
            >
              {char}
            </button>
          ))}
        </div>
      </div>

      {/* Exercițiul 2 */}
      <section className="rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
          <div>
            <p className="text-xs font-semibold text-[#1e40af]">
              Exercițiul 2 · Conjugare ghidată (8 itemi)
            </p>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] mt-0.5">
              Scrie forma corectă a verbului din paranteză la Le Futur Simple
            </h2>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {ex2Checked && (
              <span className="text-sm font-bold font-mono-tabular text-[#0f766e] mr-2">
                Scor: {ex2Score} / {EX2_ITEMS.length}
              </span>
            )}
            <button
              type="button"
              onClick={onCheckEx2}
              className="px-4 py-2 rounded-lg bg-[#1e40af] text-white text-xs font-semibold hover:bg-[#1e3a8a] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Verifică ex. 2
            </button>
            <button
              type="button"
              onClick={onResetEx2}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Resetează
            </button>
          </div>
        </div>

        <div className="mt-5 divide-y divide-[var(--border-hairline)]">
          {EX2_ITEMS.map((item, idx) => {
            const value = answers.ex2[item.id] ?? '';
            const isCorrect = item.acceptedAnswers
              .map(normalizeFrenchAnswer)
              .includes(normalizeFrenchAnswer(value));
            const hintVisible = cesMode || Boolean(openHints[item.id]);

            return (
              <div key={item.id} className="py-4 first:pt-0 last:pb-0">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="text-base text-[var(--text-primary)] leading-relaxed flex flex-wrap items-center gap-x-2 gap-y-2">
                    <span className="font-mono-tabular font-bold text-[#1e40af]">
                      {idx + 1}.
                    </span>
                    <span>{item.sentenceBefore}</span>
                    <span className="text-sm font-semibold text-[#0f766e]">
                      ({item.infinitive})
                    </span>
                    <input
                      ref={(el) => {
                        inputRefs.current[`ex2-${item.id}`] = el;
                      }}
                      type="text"
                      value={value}
                      onFocus={() => setActiveTarget({ section: 'ex2', id: item.id })}
                      onChange={(e) => onUpdateEx2(item.id, e.target.value)}
                      placeholder="scrie verbul..."
                      aria-label={`Conjugă verbul ${item.infinitive} la propoziția ${idx + 1}`}
                      className={`w-40 sm:w-44 px-3 py-1.5 rounded-lg border text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[#1e40af]/25 ${
                        ex2Checked
                          ? isCorrect
                            ? 'border-[#0f766e] bg-[#f0fdfa] text-[#065f46]'
                            : 'border-[#dc2626] bg-[#fef2f2] text-[#991b1b]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] focus:border-[#1e40af]'
                      }`}
                    />
                    <span>{item.sentenceAfter}</span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {!cesMode && (
                      <button
                        type="button"
                        onClick={() => toggleHint(item.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[var(--border-hairline)] text-xs font-semibold text-[var(--text-muted)] hover:text-[#1e40af] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        {openHints[item.id] ? 'Ascunde indiciu' : 'Indiciu'}
                      </button>
                    )}
                    {speechAvailable && (
                      <button
                        type="button"
                        onClick={() =>
                          speakFrench(
                            `${item.sentenceBefore} ${value || item.acceptedAnswers[0]} ${item.sentenceAfter}`,
                            cesMode
                          )
                        }
                        aria-label={`Ascultă propoziția ${idx + 1}`}
                        className="p-2 rounded-lg border border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[#1e40af] transition-colors cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                {hintVisible && !ex2Checked && (
                  <p className="mt-2 text-xs text-[var(--text-muted)]">
                    Indiciu: radical{' '}
                    <span className="font-semibold text-[#1e3a8a]">{item.stemHint}</span> · terminație{' '}
                    <span className="font-semibold text-[#065f46]">{item.endingHint}</span>
                  </p>
                )}

                {ex2Checked && (
                  <div className="mt-2.5 flex items-start gap-2 text-sm">
                    {isCorrect ? (
                      <CheckCircle2
                        className="w-4 h-4 text-[#0f766e] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="w-4 h-4 text-[#dc2626] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <div>
                      <span
                        className={`font-bold mr-2 ${
                          isCorrect ? 'text-[#065f46]' : 'text-[#991b1b]'
                        }`}
                      >
                        {isCorrect
                          ? 'Corect'
                          : `Răspuns corect: ${item.acceptedAnswers[0]}`}
                      </span>
                      <span className="text-[var(--text-muted)]">{item.explanationRo}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Exercițiul 3 */}
      <section className="rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
          <div>
            <p className="text-xs font-semibold text-[#1e40af]">
              Exercițiul 3 · Transformare (5 itemi)
            </p>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] mt-0.5">
              Trece verbul din prezent în Le Futur Simple
            </h2>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {ex3Checked && (
              <span className="text-sm font-bold font-mono-tabular text-[#0f766e] mr-2">
                Scor: {ex3Score} / {EX3_ITEMS.length}
              </span>
            )}
            <button
              type="button"
              onClick={onCheckEx3}
              className="px-4 py-2 rounded-lg bg-[#1e40af] text-white text-xs font-semibold hover:bg-[#1e3a8a] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Verifică ex. 3
            </button>
            <button
              type="button"
              onClick={onResetEx3}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Resetează
            </button>
          </div>
        </div>

        <div className="mt-5 divide-y divide-[var(--border-hairline)]">
          {EX3_ITEMS.map((item, idx) => {
            const value = answers.ex3[item.id] ?? '';
            const isCorrect = item.acceptedAnswers
              .map(normalizeFrenchAnswer)
              .includes(normalizeFrenchAnswer(value));
            const hintVisible = cesMode || Boolean(openHints[item.id]);

            return (
              <div key={item.id} className="py-4 first:pt-0 last:pb-0">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-2 flex-1">
                    <p className="text-sm text-[var(--text-muted)]">
                      <span className="font-mono-tabular font-bold text-[#1e40af] mr-2">
                        {idx + 1}.
                      </span>
                      Prezent: <span className="font-medium text-[var(--text-primary)]">{item.presentSentence}</span>{' '}
                      <span className="text-xs">
                        (verb: <strong>{item.presentVerb}</strong> ← {item.infinitive})
                      </span>
                    </p>

                    <div className="flex flex-wrap items-center gap-2 text-base font-medium text-[var(--text-primary)]">
                      <span className="text-xs font-semibold text-[#0f766e]">Viitor →</span>
                      <span>{item.futureBefore}</span>
                      <input
                        ref={(el) => {
                          inputRefs.current[`ex3-${item.id}`] = el;
                        }}
                        type="text"
                        value={value}
                        onFocus={() => setActiveTarget({ section: 'ex3', id: item.id })}
                        onChange={(e) => onUpdateEx3(item.id, e.target.value)}
                        placeholder="forma la viitor..."
                        aria-label={`Transformă verbul ${item.infinitive} la viitor pentru propoziția ${idx + 1}`}
                        className={`w-40 sm:w-44 px-3 py-1.5 rounded-lg border text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[#1e40af]/25 ${
                          ex3Checked
                            ? isCorrect
                              ? 'border-[#0f766e] bg-[#f0fdfa] text-[#065f46]'
                              : 'border-[#dc2626] bg-[#fef2f2] text-[#991b1b]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] focus:border-[#1e40af]'
                        }`}
                      />
                      <span>{item.futureAfter}</span>
                    </div>
                  </div>

                  {!cesMode && (
                    <button
                      type="button"
                      onClick={() => toggleHint(item.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[var(--border-hairline)] text-xs font-semibold text-[var(--text-muted)] hover:text-[#1e40af] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      {openHints[item.id] ? 'Ascunde' : 'Indiciu'}
                    </button>
                  )}
                </div>

                {hintVisible && !ex3Checked && (
                  <p className="mt-2 text-xs text-[var(--text-muted)]">Indiciu: {item.hintRo}</p>
                )}

                {ex3Checked && (
                  <div className="mt-2.5 flex items-start gap-2 text-sm">
                    {isCorrect ? (
                      <CheckCircle2
                        className="w-4 h-4 text-[#0f766e] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="w-4 h-4 text-[#dc2626] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <div>
                      <span
                        className={`font-bold mr-2 ${
                          isCorrect ? 'text-[#065f46]' : 'text-[#991b1b]'
                        }`}
                      >
                        {isCorrect
                          ? 'Corect'
                          : `Răspuns corect: ${item.acceptedAnswers[0]}`}
                      </span>
                      <span className="text-[var(--text-muted)]">{item.explanationRo}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Exercițiul 4 — Proiect Eco */}
      <section
        id="proiect-eco"
        className="rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7"
      >
        <div className="border-b border-[var(--border-hairline)] pb-4">
          <p className="text-xs font-semibold text-[#0f766e]">
            Exercițiul 4 · Producere de mesaj scris (Des ados engagés)
          </p>
          <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] mt-0.5">
            Proiectul nostru verde — 3 promisiuni pentru viitor
          </h2>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Scrie câte o propoziție în limba franceză pentru fiecare situație, folosind cel puțin un verb la{' '}
            <strong className="text-[var(--text-primary)]">Le Futur Simple</strong>.
          </p>
        </div>

        {/* Banca de vocabular */}
        <div className="mt-4 rounded-xl bg-[var(--bg-subtle)] p-4">
          <p className="text-xs font-semibold text-[var(--text-muted)] mb-2.5">
            Bancă de expresii utile (clic pe o expresie pentru a o insera în propoziția activă):
          </p>
          <div className="flex flex-wrap gap-2">
            {ECO_WORD_BANK.map((entry) => (
              <button
                key={entry.fr}
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  insertTextAtCursor(entry.fr, 'ex4');
                }}
                className="px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-primary)] hover:border-[#0f766e] hover:text-[#0f766e] transition-colors cursor-pointer"
                title={entry.ro}
              >
                {entry.fr}{' '}
                <span className="font-normal text-[var(--text-muted)]">({entry.ro})</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 space-y-5">
          {ECO_PROMPTS.map((prompt) => {
            const text = answers.ex4[prompt.id] ?? '';
            const trimmed = text.trim();
            const hasFutureMarker = FUTURE_PATTERN.test(trimmed);
            const wordCount = trimmed ? trimmed.split(/\s+/).length : 0;

            return (
              <div
                key={prompt.id}
                className="rounded-xl border border-[var(--border-hairline)] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <label
                    htmlFor={`eco-${prompt.id}`}
                    className="text-sm font-bold text-[var(--text-primary)]"
                  >
                    {prompt.titleRo}
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenEcoExamples((prev) => ({
                        ...prev,
                        [prompt.id]: !prev[prompt.id],
                      }))
                    }
                    className="text-xs font-semibold text-[#1e40af] hover:underline cursor-pointer"
                  >
                    {openEcoExamples[prompt.id] ? 'Ascunde modelul' : 'Vezi un model'}
                  </button>
                </div>

                {openEcoExamples[prompt.id] && (
                  <div className="mb-3 rounded-lg bg-[#eff6ff] px-3 py-2 text-xs text-[#1e3a8a] flex items-center justify-between gap-2">
                    <span>
                      <strong>Model:</strong> {prompt.exampleFr}
                    </span>
                    {speechAvailable && (
                      <button
                        type="button"
                        onClick={() => speakFrench(prompt.exampleFr, cesMode)}
                        aria-label="Ascultă modelul în franceză"
                        className="p-1 text-[#1e40af] hover:bg-white/60 rounded cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                )}

                <textarea
                  id={`eco-${prompt.id}`}
                  ref={(el) => {
                    inputRefs.current[`ex4-${prompt.id}`] = el;
                  }}
                  rows={2}
                  value={text}
                  onFocus={() => setActiveTarget({ section: 'ex4', id: prompt.id })}
                  onChange={(e) => onUpdateEx4(prompt.id, e.target.value)}
                  placeholder={prompt.placeholderFr}
                  className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#0f766e] focus:ring-2 focus:ring-[#0f766e]/20"
                />

                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono-tabular text-[var(--text-muted)]">
                    {wordCount} {wordCount === 1 ? 'cuvânt' : 'cuvinte'}
                  </span>
                  {trimmed.length > 0 && (
                    <span
                      className={`font-semibold ${
                        hasFutureMarker ? 'text-[#065f46]' : 'text-[#b45309]'
                      }`}
                    >
                      {hasFutureMarker
                        ? '✓ Verb la Le Futur Simple detectat'
                        : 'Sfat: include o terminație de viitor (-ai, -as, -a, -ons, -ez, -ont)'}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
