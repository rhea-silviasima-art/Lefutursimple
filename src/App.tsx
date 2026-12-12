import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckSquare,
  ChevronDown,
  Download,
  Eye,
  Printer,
  RotateCcw,
} from 'lucide-react';
import { ExercisesSection, WorksheetAnswers } from './components/ExercisesSection';
import { GrammarStudio } from './components/GrammarStudio';
import { PrintableSheet, StudentInfo } from './components/PrintableSheet';
import { ReflectionSection, ReflectionState } from './components/ReflectionSection';
import {
  CURRICULUM_ITEMS,
  ECO_PROMPTS,
  EX1_ITEMS,
  EX2_ITEMS,
  EX3_ITEMS,
  REFLECTION_CRITERIA,
} from './data/worksheetData';
import { exportWorksheetToPdf } from './utils/pdfExport';
import { normalizeFrenchAnswer } from './utils/speech';

const STORAGE_KEY = 'futur_simple_fisa_v1';

interface SavedWorksheetState {
  cesMode: boolean;
  student: StudentInfo;
  answers: WorksheetAnswers;
  reflection: ReflectionState;
  checked: {
    ex1: boolean;
    ex2: boolean;
    ex3: boolean;
  };
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getInitialState(): SavedWorksheetState {
  const fallback: SavedWorksheetState = {
    cesMode: false,
    student: {
      name: '',
      studentClass: '',
      date: getTodayIso(),
    },
    answers: {
      ex1: {},
      ex2: {},
      ex3: {},
      ex4: {},
    },
    reflection: {
      ratings: {},
      easiestNote: '',
      toPracticeNote: '',
    },
    checked: {
      ex1: false,
      ex2: false,
      ex3: false,
    },
  };

  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<SavedWorksheetState>;
    return {
      cesMode: Boolean(parsed.cesMode),
      student: {
        name: parsed.student?.name ?? '',
        studentClass: parsed.student?.studentClass ?? '',
        date: parsed.student?.date || getTodayIso(),
      },
      answers: {
        ex1: parsed.answers?.ex1 ?? {},
        ex2: parsed.answers?.ex2 ?? {},
        ex3: parsed.answers?.ex3 ?? {},
        ex4: parsed.answers?.ex4 ?? {},
      },
      reflection: {
        ratings: parsed.reflection?.ratings ?? {},
        easiestNote: parsed.reflection?.easiestNote ?? '',
        toPracticeNote: parsed.reflection?.toPracticeNote ?? '',
      },
      checked: {
        ex1: Boolean(parsed.checked?.ex1),
        ex2: Boolean(parsed.checked?.ex2),
        ex3: Boolean(parsed.checked?.ex3),
      },
    };
  } catch {
    return fallback;
  }
}

export default function App() {
  const [state, setState] = useState<SavedWorksheetState>(getInitialState);
  const [validationErrors, setValidationErrors] = useState<{
    name?: string;
    studentClass?: string;
  }>({});
  const [isExporting, setIsExporting] = useState(false);
  const [exportMessage, setExportMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [confirmFullReset, setConfirmFullReset] = useState(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const classInputRef = useRef<HTMLInputElement | null>(null);
  const page1Ref = useRef<HTMLDivElement | null>(null);
  const page2Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.body.classList.toggle('ces-mode', state.cesMode);
  }, [state.cesMode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const progressStats = useMemo(() => {
    const ex1Done = EX1_ITEMS.filter((i) => Boolean(state.answers.ex1[i.id])).length;
    const ex2Done = EX2_ITEMS.filter(
      (i) => (state.answers.ex2[i.id] ?? '').trim().length > 0
    ).length;
    const ex3Done = EX3_ITEMS.filter(
      (i) => (state.answers.ex3[i.id] ?? '').trim().length > 0
    ).length;
    const ex4Done = ECO_PROMPTS.filter(
      (p) => (state.answers.ex4[p.id] ?? '').trim().length > 0
    ).length;
    const reflDone = REFLECTION_CRITERIA.filter((c) =>
      Boolean(state.reflection.ratings[c.id])
    ).length;

    const totalTasks =
      EX1_ITEMS.length +
      EX2_ITEMS.length +
      EX3_ITEMS.length +
      ECO_PROMPTS.length +
      REFLECTION_CRITERIA.length;
    const completedTasks = ex1Done + ex2Done + ex3Done + ex4Done + reflDone;
    const percent = Math.round((completedTasks / totalTasks) * 100);

    const ex1Score = EX1_ITEMS.filter(
      (i) => state.answers.ex1[i.id] === i.correctAnswer
    ).length;
    const ex2Score = EX2_ITEMS.filter((i) =>
      i.acceptedAnswers
        .map(normalizeFrenchAnswer)
        .includes(normalizeFrenchAnswer(state.answers.ex2[i.id] ?? ''))
    ).length;
    const ex3Score = EX3_ITEMS.filter((i) =>
      i.acceptedAnswers
        .map(normalizeFrenchAnswer)
        .includes(normalizeFrenchAnswer(state.answers.ex3[i.id] ?? ''))
    ).length;

    const anyChecked = state.checked.ex1 || state.checked.ex2 || state.checked.ex3;
    const verifiedScore =
      (state.checked.ex1 ? ex1Score : 0) +
      (state.checked.ex2 ? ex2Score : 0) +
      (state.checked.ex3 ? ex3Score : 0);
    const verifiedMax =
      (state.checked.ex1 ? EX1_ITEMS.length : 0) +
      (state.checked.ex2 ? EX2_ITEMS.length : 0) +
      (state.checked.ex3 ? EX3_ITEMS.length : 0);

    return {
      completedTasks,
      totalTasks,
      percent,
      anyChecked,
      verifiedScore,
      verifiedMax,
    };
  }, [state]);

  const validateStudentInfo = (): boolean => {
    const errors: { name?: string; studentClass?: string } = {};
    if (!state.student.name.trim()) {
      errors.name = 'Completează numele și prenumele înainte de export.';
    }
    if (!state.student.studentClass.trim()) {
      errors.studentClass = 'Completează clasa (ex. a VIII-a A).';
    }
    setValidationErrors(errors);

    if (errors.name) {
      nameInputRef.current?.focus();
      nameInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return false;
    }
    if (errors.studentClass) {
      classInputRef.current?.focus();
      classInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return false;
    }
    return true;
  };

  const handleExportPdf = async () => {
    setExportMessage(null);
    if (!validateStudentInfo()) return;
    if (!page1Ref.current || !page2Ref.current) return;

    setIsExporting(true);
    try {
      setState((prev) => ({
        ...prev,
        checked: { ex1: true, ex2: true, ex3: true },
      }));

      await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
      await exportWorksheetToPdf(
        page1Ref.current,
        page2Ref.current,
        state.student.name,
        state.student.studentClass
      );
      setExportMessage({
        type: 'success',
        text: 'Fișa PDF A4 a fost generată și descărcată.',
      });
    } catch {
      setExportMessage({
        type: 'error',
        text: 'Nu s-a putut genera PDF-ul. Poți folosi butonul „Tipărește fișa” (Ctrl+P).',
      });
    } finally {
      setIsExporting(false);
    }
  };

  const handleCheckAll = () => {
    setState((prev) => ({
      ...prev,
      checked: { ex1: true, ex2: true, ex3: true },
    }));
  };

  const handleFullReset = () => {
    if (!confirmFullReset) {
      setConfirmFullReset(true);
      setTimeout(() => setConfirmFullReset(false), 4000);
      return;
    }
    setConfirmFullReset(false);
    setExportMessage(null);
    setValidationErrors({});
    setState({
      cesMode: state.cesMode,
      student: {
        name: '',
        studentClass: '',
        date: getTodayIso(),
      },
      answers: { ex1: {}, ex2: {}, ex3: {}, ex4: {} },
      reflection: { ratings: {}, easiestNote: '', toPracticeNote: '' },
      checked: { ex1: false, ex2: false, ex3: false },
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar (Contract strict 3 zone) */}
      <header className="no-print border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-base sm:text-lg font-bold tracking-tight text-[#1e40af] whitespace-nowrap shrink-0"
          >
            Atelier Futur Simple
          </a>

          <nav
            aria-label="Navigare secțiuni fișă"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--text-muted)]"
          >
            <a
              href="#ghid-vizual"
              className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Ghid vizual
            </a>
            <a
              href="#exercitii"
              className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Exerciții
            </a>
            <a
              href="#proiect-eco"
              className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Proiect eco
            </a>
            <a
              href="#auto-reflectie"
              className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Auto-reflecție
            </a>
          </nav>

          <button
            type="button"
            onClick={handleExportPdf}
            disabled={isExporting}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1e40af] text-white text-xs font-semibold hover:bg-[#1e3a8a] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            {isExporting ? 'Se generează...' : 'Exportă PDF A4'}
          </button>
        </div>
      </header>

      {/* Bara sticky compactă de progres (sub 15% din ecran pe mobil) */}
      <div className="no-print sticky top-2 z-40 px-4 sm:px-6 mt-3">
        <div className="max-w-[1040px] mx-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 backdrop-blur-sm px-4 py-2.5 shadow-sm">
          <div className="flex items-center justify-between gap-4 text-xs font-semibold mb-1.5">
            <span className="text-[var(--text-primary)] font-mono-tabular">
              Progres completare: {progressStats.completedTasks} / {progressStats.totalTasks} ({progressStats.percent}%)
            </span>
            <span className="text-[#0f766e] font-mono-tabular">
              {progressStats.anyChecked
                ? `Scor verificat: ${progressStats.verifiedScore} / ${progressStats.verifiedMax}`
                : 'Salvare automată activă'}
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#1e40af] to-[#0f766e] transition-[width] duration-300"
              style={{ width: `${progressStats.percent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Conținut principal */}
      <main id="top" className="no-print flex-1 max-w-[1040px] w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Card Antet & Identificare Elev */}
        <section className="rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
            <div>
              <p className="text-xs font-semibold text-[var(--text-muted)]">
                Limba Franceză L2 · Clasa a VIII-a · Unitatea „Des ados engagés”
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1e40af] mt-1.5 text-balance leading-tight">
                Le Futur Simple – Fișă Interactivă & Auto-Reflecție
              </h1>
              <p className="text-sm text-[var(--text-muted)] mt-1.5 max-w-2xl">
                Exersează formarea viitorului în limba franceză prin activități tematice despre protejarea mediului, apoi autoevaluează-ți progresul.
              </p>
            </div>

            {/* Comutator Mod CES */}
            <button
              type="button"
              role="switch"
              aria-checked={state.cesMode}
              onClick={() =>
                setState((prev) => ({ ...prev, cesMode: !prev.cesMode }))
              }
              className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-left transition-colors shrink-0 cursor-pointer ${
                state.cesMode
                  ? 'border-[#d97706] bg-[#fffbeb] text-[#92400e]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[#d97706]/60'
              }`}
            >
              <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="text-xs font-bold whitespace-nowrap">
                {state.cesMode ? 'Mod CES activ (Lexend + indicii)' : 'Activează Mod CES'}
              </span>
            </button>
          </div>

          {/* Date identificare elev */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-6">
              <label
                htmlFor="student-name"
                className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
              >
                Nume și prenume elev *
              </label>
              <input
                ref={nameInputRef}
                id="student-name"
                type="text"
                value={state.student.name}
                onChange={(e) => {
                  setValidationErrors((prev) => ({ ...prev, name: undefined }));
                  setState((prev) => ({
                    ...prev,
                    student: { ...prev.student, name: e.target.value },
                  }));
                }}
                placeholder="Ex.: Popescu Andrei"
                className={`w-full rounded-lg border px-3.5 py-2.5 text-sm bg-[var(--bg-surface)] text-[var(--text-primary)] focus:outline-none focus:ring-2 ${
                  validationErrors.name
                    ? 'border-[#dc2626] bg-[#fef2f2] focus:ring-[#dc2626]/20'
                    : 'border-[var(--border-hairline)] focus:border-[#1e40af] focus:ring-[#1e40af]/20'
                }`}
              />
              {validationErrors.name && (
                <p className="mt-1 text-xs font-semibold text-[#dc2626]">
                  {validationErrors.name}
                </p>
              )}
            </div>

            <div className="sm:col-span-3">
              <label
                htmlFor="student-class"
                className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
              >
                Clasa *
              </label>
              <input
                ref={classInputRef}
                id="student-class"
                type="text"
                value={state.student.studentClass}
                onChange={(e) => {
                  setValidationErrors((prev) => ({
                    ...prev,
                    studentClass: undefined,
                  }));
                  setState((prev) => ({
                    ...prev,
                    student: { ...prev.student, studentClass: e.target.value },
                  }));
                }}
                placeholder="Ex.: a VIII-a A"
                className={`w-full rounded-lg border px-3.5 py-2.5 text-sm bg-[var(--bg-surface)] text-[var(--text-primary)] focus:outline-none focus:ring-2 ${
                  validationErrors.studentClass
                    ? 'border-[#dc2626] bg-[#fef2f2] focus:ring-[#dc2626]/20'
                    : 'border-[var(--border-hairline)] focus:border-[#1e40af] focus:ring-[#1e40af]/20'
                }`}
              />
              {validationErrors.studentClass && (
                <p className="mt-1 text-xs font-semibold text-[#dc2626]">
                  {validationErrors.studentClass}
                </p>
              )}
            </div>

            <div className="sm:col-span-3">
              <label
                htmlFor="student-date"
                className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
              >
                Data
              </label>
              <input
                id="student-date"
                type="date"
                value={state.student.date}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    student: { ...prev.student, date: e.target.value },
                  }))
                }
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-mono-tabular text-[var(--text-primary)] focus:outline-none focus:border-[#1e40af] focus:ring-2 focus:ring-[#1e40af]/20"
              />
            </div>
          </div>

          {/* Acordeon Programa Școlară */}
          <details className="mt-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-3 group">
            <summary className="flex items-center justify-between gap-2 text-xs sm:text-sm font-bold text-[#1e40af] cursor-pointer list-none">
              <span>Competențe din Programa Școlară (Limba franceză L2, Clasa a VIII-a)</span>
              <ChevronDown
                className="w-4 h-4 transition-transform group-open:rotate-180 shrink-0"
                aria-hidden="true"
              />
            </summary>
            <ul className="mt-3 space-y-1.5 pl-4 list-disc text-xs sm:text-sm text-[var(--text-muted)]">
              {CURRICULUM_ITEMS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </details>
        </section>

        {/* Studio Gramatical Interactiv */}
        <GrammarStudio cesMode={state.cesMode} />

        {/* Exerciții 1-4 */}
        <ExercisesSection
          answers={state.answers}
          cesMode={state.cesMode}
          ex1Checked={state.checked.ex1}
          ex2Checked={state.checked.ex2}
          ex3Checked={state.checked.ex3}
          onUpdateEx1={(id, value) =>
            setState((prev) => ({
              ...prev,
              answers: { ...prev.answers, ex1: { ...prev.answers.ex1, [id]: value } },
            }))
          }
          onUpdateEx2={(id, value) =>
            setState((prev) => ({
              ...prev,
              answers: { ...prev.answers, ex2: { ...prev.answers.ex2, [id]: value } },
            }))
          }
          onUpdateEx3={(id, value) =>
            setState((prev) => ({
              ...prev,
              answers: { ...prev.answers, ex3: { ...prev.answers.ex3, [id]: value } },
            }))
          }
          onUpdateEx4={(id, value) =>
            setState((prev) => ({
              ...prev,
              answers: { ...prev.answers, ex4: { ...prev.answers.ex4, [id]: value } },
            }))
          }
          onCheckEx1={() =>
            setState((prev) => ({ ...prev, checked: { ...prev.checked, ex1: true } }))
          }
          onResetEx1={() =>
            setState((prev) => ({
              ...prev,
              answers: { ...prev.answers, ex1: {} },
              checked: { ...prev.checked, ex1: false },
            }))
          }
          onCheckEx2={() =>
            setState((prev) => ({ ...prev, checked: { ...prev.checked, ex2: true } }))
          }
          onResetEx2={() =>
            setState((prev) => ({
              ...prev,
              answers: { ...prev.answers, ex2: {} },
              checked: { ...prev.checked, ex2: false },
            }))
          }
          onCheckEx3={() =>
            setState((prev) => ({ ...prev, checked: { ...prev.checked, ex3: true } }))
          }
          onResetEx3={() =>
            setState((prev) => ({
              ...prev,
              answers: { ...prev.answers, ex3: {} },
              checked: { ...prev.checked, ex3: false },
            }))
          }
        />

        {/* Auto-Reflecție */}
        <ReflectionSection
          reflection={state.reflection}
          onUpdateRating={(id, level) =>
            setState((prev) => ({
              ...prev,
              reflection: {
                ...prev.reflection,
                ratings: { ...prev.reflection.ratings, [id]: level },
              },
            }))
          }
          onUpdateNote={(field, value) =>
            setState((prev) => ({
              ...prev,
              reflection: { ...prev.reflection, [field]: value },
            }))
          }
        />

        {/* Acțiuni finale & Export */}
        <section className="rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]">
                Finalizare și predare fișă
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-0.5">
                Verifică exercițiile și descarcă fișa completată în format PDF A4 pentru portofoliu sau predare.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCheckAll}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#0f766e] bg-[#f0fdfa] text-[#065f46] text-xs font-bold hover:bg-[#ccfbf1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <CheckSquare className="w-4 h-4" aria-hidden="true" />
                Verifică exercițiile 1–3
              </button>

              <button
                type="button"
                onClick={handleExportPdf}
                disabled={isExporting}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1e40af] text-white text-xs font-bold hover:bg-[#1e3a8a] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                {isExporting ? 'Se generează PDF...' : 'Exportă PDF A4'}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                Tipărește
              </button>

              <button
                type="button"
                onClick={handleFullReset}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  confirmFullReset
                    ? 'border-[#dc2626] bg-[#fef2f2] text-[#991b1b]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[#dc2626]'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                {confirmFullReset ? 'Confirmă resetarea' : 'Resetează tot'}
              </button>
            </div>
          </div>

          {exportMessage && (
            <p
              className={`mt-3 text-xs font-semibold ${
                exportMessage.type === 'success' ? 'text-[#065f46]' : 'text-[#dc2626]'
              }`}
            >
              {exportMessage.text}
            </p>
          )}
        </section>
      </main>

      <footer className="no-print border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] mt-8">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <span>Fișă interactivă de limba franceză L2 · Clasa a VIII-a · Le Futur Simple</span>
          <span>Progresul se salvează automat în browser</span>
        </div>
      </footer>

      {/* Componenta dedicată A4 pentru export PDF curat */}
      <PrintableSheet
        student={state.student}
        answers={state.answers}
        reflection={state.reflection}
        page1Ref={page1Ref}
        page2Ref={page2Ref}
      />
    </div>
  );
}
