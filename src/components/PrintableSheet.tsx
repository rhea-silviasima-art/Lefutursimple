import React from 'react';
import {
  CONFIDENCE_OPTIONS,
  ECO_PROMPTS,
  EX1_ITEMS,
  EX2_ITEMS,
  EX3_ITEMS,
  REFLECTION_CRITERIA,
} from '../data/worksheetData';
import { normalizeFrenchAnswer } from '../utils/speech';
import { WorksheetAnswers } from './ExercisesSection';
import { ReflectionState } from './ReflectionSection';

export interface StudentInfo {
  name: string;
  studentClass: string;
  date: string;
}

interface PrintableSheetProps {
  student: StudentInfo;
  answers: WorksheetAnswers;
  reflection: ReflectionState;
  page1Ref: React.RefObject<HTMLDivElement | null>;
  page2Ref: React.RefObject<HTMLDivElement | null>;
}

const pageStyle: React.CSSProperties = {
  width: '794px',
  minHeight: '1123px',
  backgroundColor: '#ffffff',
  color: '#0f172a',
  padding: '40px 44px',
  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
};

export function PrintableSheet({
  student,
  answers,
  reflection,
  page1Ref,
  page2Ref,
}: PrintableSheetProps) {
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

  const totalObjective = ex1Score + ex2Score + ex3Score;
  const maxObjective = EX1_ITEMS.length + EX2_ITEMS.length + EX3_ITEMS.length;

  return (
    <div
      aria-hidden="true"
      className="print-only-sheet"
      style={{
        position: 'fixed',
        left: '-10000px',
        top: 0,
        pointerEvents: 'none',
        zIndex: -1,
      }}
    >
      {/* PAGINA 1 A4 */}
      <div ref={page1Ref} className="print-page-break" style={pageStyle}>
        <div>
          <div
            style={{
              borderBottom: '2px solid #1e40af',
              paddingBottom: '12px',
              marginBottom: '16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
            }}
          >
            <div>
              <div style={{ fontSize: '11px', fontWeight: 700, color: '#0f766e' }}>
                Limba Franceză L2 · Clasa a VIII-a · Unitatea „Des ados engagés”
              </div>
              <h1 style={{ fontSize: '20px', fontWeight: 700, color: '#1e40af', margin: '4px 0 0' }}>
                Le Futur Simple – Fișă de lucru & Auto-Reflecție
              </h1>
            </div>
            <div style={{ textAlign: 'right', fontSize: '12px' }}>
              <div style={{ fontWeight: 700, color: '#0f172a' }}>
                Scor exerciții 1–3: {totalObjective} / {maxObjective}
              </div>
              <div style={{ color: '#475569', fontSize: '11px' }}>Pagina 1 din 2</div>
            </div>
          </div>

          {/* Date elev */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '2fr 1fr 1fr',
              gap: '12px',
              padding: '10px 14px',
              backgroundColor: '#f8fafc',
              border: '1px solid #cbd5e1',
              borderRadius: '8px',
              marginBottom: '18px',
              fontSize: '12px',
            }}
          >
            <div>
              <strong style={{ color: '#475569' }}>Elev(ă):</strong>{' '}
              <span>{student.name || '—'}</span>
            </div>
            <div>
              <strong style={{ color: '#475569' }}>Clasa:</strong>{' '}
              <span>{student.studentClass || '—'}</span>
            </div>
            <div>
              <strong style={{ color: '#475569' }}>Data:</strong>{' '}
              <span>{student.date || '—'}</span>
            </div>
          </div>

          {/* Exercițiul 1 */}
          <div style={{ marginBottom: '20px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '8px',
              }}
            >
              <h2 style={{ fontSize: '14px', fontWeight: 700, color: '#1e40af', margin: 0 }}>
                Exercițiul 1. Alege forma corectă la Le Futur Simple
              </h2>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#0f766e' }}>
                {ex1Score} / {EX1_ITEMS.length}
              </span>
            </div>
            <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 14px' }}>
              {EX1_ITEMS.map((item, idx) => {
                const picked = answers.ex1[item.id] ?? '';
                const ok = picked === item.correctAnswer;
                return (
                  <div
                    key={item.id}
                    style={{
                      fontSize: '12px',
                      padding: '6px 0',
                      borderBottom:
                        idx < EX1_ITEMS.length - 1 ? '1px solid #f1f5f9' : 'none',
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '12px',
                    }}
                  >
                    <span>
                      <strong>{idx + 1}.</strong> {item.sentenceBefore}
                      <strong style={{ color: '#1e40af', textDecoration: 'underline' }}>
                        {picked || '______'}
                      </strong>
                      {item.sentenceAfter} ({item.infinitive})
                    </span>
                    <span
                      style={{
                        fontWeight: 700,
                        color: ok ? '#0f766e' : '#dc2626',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {ok ? '✓ Corect' : `✕ (${item.correctAnswer})`}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Exercițiul 2 */}
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '8px',
              }}
            >
              <h2 style={{ fontSize: '14px', fontWeight: 700, color: '#1e40af', margin: 0 }}>
                Exercițiul 2. Completează cu forma corectă la Le Futur Simple
              </h2>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#0f766e' }}>
                {ex2Score} / {EX2_ITEMS.length}
              </span>
            </div>
            <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 14px' }}>
              {EX2_ITEMS.map((item, idx) => {
                const val = answers.ex2[item.id] ?? '';
                const ok = item.acceptedAnswers
                  .map(normalizeFrenchAnswer)
                  .includes(normalizeFrenchAnswer(val));
                return (
                  <div
                    key={item.id}
                    style={{
                      fontSize: '12px',
                      padding: '6px 0',
                      borderBottom:
                        idx < EX2_ITEMS.length - 1 ? '1px solid #f1f5f9' : 'none',
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '12px',
                    }}
                  >
                    <span>
                      <strong>{idx + 1}.</strong> {item.sentenceBefore} ({item.infinitive}){' '}
                      <strong style={{ color: '#1e40af', textDecoration: 'underline' }}>
                        {val || '______'}
                      </strong>{' '}
                      {item.sentenceAfter}
                    </span>
                    <span
                      style={{
                        fontWeight: 700,
                        color: ok ? '#0f766e' : '#dc2626',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {ok ? '✓ Corect' : `✕ (${item.acceptedAnswers[0]})`}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid #e2e8f0',
            paddingTop: '10px',
            fontSize: '10px',
            color: '#64748b',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <span>Fișă interactivă · Le Futur Simple (Clasa a VIII-a L2)</span>
          <span>Pagina 1 / 2</span>
        </div>
      </div>

      {/* PAGINA 2 A4 */}
      <div ref={page2Ref} style={pageStyle}>
        <div>
          <div
            style={{
              borderBottom: '1px solid #cbd5e1',
              paddingBottom: '10px',
              marginBottom: '18px',
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '12px',
              color: '#475569',
            }}
          >
            <span>
              <strong>Elev(ă):</strong> {student.name || '—'} · <strong>Clasa:</strong>{' '}
              {student.studentClass || '—'}
            </span>
            <span>Pagina 2 din 2</span>
          </div>

          {/* Exercițiul 3 */}
          <div style={{ marginBottom: '20px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '8px',
              }}
            >
              <h2 style={{ fontSize: '14px', fontWeight: 700, color: '#1e40af', margin: 0 }}>
                Exercițiul 3. Transformare din prezent în Le Futur Simple
              </h2>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#0f766e' }}>
                {ex3Score} / {EX3_ITEMS.length}
              </span>
            </div>
            <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 14px' }}>
              {EX3_ITEMS.map((item, idx) => {
                const val = answers.ex3[item.id] ?? '';
                const ok = item.acceptedAnswers
                  .map(normalizeFrenchAnswer)
                  .includes(normalizeFrenchAnswer(val));
                return (
                  <div
                    key={item.id}
                    style={{
                      fontSize: '12px',
                      padding: '6px 0',
                      borderBottom:
                        idx < EX3_ITEMS.length - 1 ? '1px solid #f1f5f9' : 'none',
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '12px',
                    }}
                  >
                    <span>
                      <strong>{idx + 1}.</strong> {item.futureBefore}{' '}
                      <strong style={{ color: '#1e40af', textDecoration: 'underline' }}>
                        {val || '______'}
                      </strong>{' '}
                      {item.futureAfter}
                    </span>
                    <span
                      style={{
                        fontWeight: 700,
                        color: ok ? '#0f766e' : '#dc2626',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {ok ? '✓ Corect' : `✕ (${item.acceptedAnswers[0]})`}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Exercițiul 4 */}
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '14px', fontWeight: 700, color: '#0f766e', margin: '0 0 8px' }}>
              Exercițiul 4. Proiectul nostru verde — Promisiuni la Le Futur Simple
            </h2>
            <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 14px' }}>
              {ECO_PROMPTS.map((prompt, idx) => (
                <div
                  key={prompt.id}
                  style={{
                    fontSize: '12px',
                    padding: '7px 0',
                    borderBottom:
                      idx < ECO_PROMPTS.length - 1 ? '1px solid #f1f5f9' : 'none',
                  }}
                >
                  <div style={{ fontWeight: 700, color: '#334155', marginBottom: '3px' }}>
                    {prompt.titleRo}
                  </div>
                  <div style={{ color: '#0f172a', minHeight: '18px' }}>
                    {answers.ex4[prompt.id]?.trim() || '— (necompletat)'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Auto-Reflecție */}
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '14px', fontWeight: 700, color: '#1e40af', margin: '0 0 8px' }}>
              Secțiunea 5. Fișă de Auto-Reflecție
            </h2>
            <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 14px' }}>
              {REFLECTION_CRITERIA.map((c, idx) => {
                const chosen = CONFIDENCE_OPTIONS.find(
                  (o) => o.value === reflection.ratings[c.id]
                );
                return (
                  <div
                    key={c.id}
                    style={{
                      fontSize: '12px',
                      padding: '6px 0',
                      borderBottom:
                        idx < REFLECTION_CRITERIA.length - 1 ? '1px solid #f1f5f9' : 'none',
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '12px',
                    }}
                  >
                    <span>
                      <strong>{idx + 1}.</strong> {c.statementRo}
                    </span>
                    <span style={{ fontWeight: 700, color: '#1e40af', whiteSpace: 'nowrap' }}>
                      {chosen ? chosen.labelRo : 'Neselectat'}
                    </span>
                  </div>
                );
              })}

              <div
                style={{
                  marginTop: '10px',
                  paddingTop: '10px',
                  borderTop: '1px solid #e2e8f0',
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '12px',
                  fontSize: '11.5px',
                }}
              >
                <div>
                  <strong style={{ color: '#475569' }}>Ce a fost ușor:</strong>
                  <div style={{ marginTop: '3px', color: '#0f172a' }}>
                    {reflection.easiestNote.trim() || '—'}
                  </div>
                </div>
                <div>
                  <strong style={{ color: '#475569' }}>De exersat în continuare:</strong>
                  <div style={{ marginTop: '3px', color: '#0f172a' }}>
                    {reflection.toPracticeNote.trim() || '—'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Rubrică profesor */}
          <div
            style={{
              border: '1px dashed #94a3b8',
              borderRadius: '8px',
              padding: '12px 14px',
              fontSize: '12px',
              color: '#475569',
              minHeight: '64px',
            }}
          >
            <strong>Aprecieri profesor / Observații:</strong>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid #e2e8f0',
            paddingTop: '10px',
            fontSize: '10px',
            color: '#64748b',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <span>Fișă interactivă · Le Futur Simple (Clasa a VIII-a L2)</span>
          <span>Pagina 2 / 2</span>
        </div>
      </div>
    </div>
  );
}
