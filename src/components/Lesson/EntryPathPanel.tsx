import { useState } from 'react';
import { PiCheckBold, PiCompass, PiWarningCircle } from 'react-icons/pi';
import { Link } from 'react-router-dom';
import { Inline } from '../Guide/inline';
import {
  getCourseEntryConfig,
  getLessonPrerequisites,
  resolvePrerequisiteDetails,
  useEntryPath,
} from '../../lessons/prerequisites';
import { useLessonStore } from '../../lessons/progress';
import './lesson.css';

export function EntryPathPanel({
  courseId,
  compact = false,
}: {
  courseId: string;
  compact?: boolean;
}) {
  const config = getCourseEntryConfig(courseId);
  const [mode, setMode] = useEntryPath(courseId);
  const store = useLessonStore();
  const [answers, setAnswers] = useState<Record<string, number>>({});

  if (!config) return null;

  const resolvedLinks = resolvePrerequisiteDetails(config.foundationLinks, courseId);
  const required = resolvedLinks.filter((item) => item.kind === 'required');
  const recommended = resolvedLinks.filter((item) => item.kind === 'recommended');

  return (
    <section
      className="entry-path-panel"
      data-compact={compact || undefined}
      aria-labelledby={`entry-path-title-${courseId}`}
    >
      <div className="entry-path-head">
        <div>
          <p className="entry-path-eyebrow">
            <PiCompass aria-hidden="true" /> Percurso de entrada (reversível)
          </p>
          <h2 id={`entry-path-title-${courseId}`}>Como você prefere começar esta trilha?</h2>
          <p className="entry-path-note">
            O conteúdo do curso é o mesmo — alternar o percurso só adapta a orientação inicial e
            <strong> nunca</strong> marca aulas puladas como concluídas.
          </p>
        </div>
        <div className="entry-path-switch" role="group" aria-label="Escolha o ponto de entrada">
          <button
            type="button"
            className="entry-path-btn"
            aria-pressed={mode === 'zero'}
            onClick={() => setMode('zero')}
          >
            Estou começando do zero
          </button>
          <button
            type="button"
            className="entry-path-btn"
            aria-pressed={mode === 'basico'}
            onClick={() => setMode('basico')}
          >
            Já conheço o básico
          </button>
        </div>
      </div>

      {mode === 'zero' ? (
        <div className="entry-path-body">
          <p>
            <Inline text={config.zeroSummary} />
          </p>
          {required.length > 0 && (
            <div className="entry-path-group">
              <h3>Pré-requisitos essenciais antes de avançar</h3>
              <ul>
                {required.map((item) => {
                  const done = Boolean(store.lessons[item.lessonId]?.done);
                  return (
                    <li key={item.lessonId} data-done={done || undefined}>
                      <Link to={item.targetUrl}>
                        {done && <PiCheckBold aria-hidden="true" />}
                        <strong>{item.title}</strong>
                      </Link>
                      <span>
                        {' '}
                        — <Inline text={item.reason} />
                      </span>
                      {done && <span className="entry-path-badge-done">concluída</span>}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          {recommended.length > 0 && (
            <div className="entry-path-group">
              <h3>Recomendado antes (ajuda se houver dúvidas)</h3>
              <ul>
                {recommended.map((item) => {
                  const done = Boolean(store.lessons[item.lessonId]?.done);
                  return (
                    <li key={item.lessonId} data-done={done || undefined}>
                      <Link to={item.targetUrl}>
                        {done && <PiCheckBold aria-hidden="true" />}
                        <strong>{item.title}</strong>
                      </Link>
                      <span>
                        {' '}
                        — <Inline text={item.reason} />
                      </span>
                      {done && <span className="entry-path-badge-done">concluída</span>}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          <div className="entry-path-footer-link">
            <Link to="/aulas/fundamentos">Abrir a base comum completa (Fundamentos)</Link>
          </div>
        </div>
      ) : (
        <div className="entry-path-body">
          <p>
            <Inline text={config.basicoSummary} />
          </p>
          {!compact && (
            <>
              <div className="entry-path-group">
                <h3>O que muda de particularidade nesta tecnologia</h3>
                <ul className="entry-path-diffs">
                  {config.differences.map((diff) => (
                    <li key={diff}>
                      <Inline text={diff} />
                    </li>
                  ))}
                </ul>
              </div>
              {config.quickCheck.length > 0 && (
                <details className="entry-path-check">
                  <summary>
                    Checagem rápida opcional ({config.quickCheck.length}{' '}
                    {config.quickCheck.length === 1 ? 'pergunta' : 'perguntas'})
                  </summary>
                  <div className="entry-path-check-list">
                    {config.quickCheck.map((q) => {
                      const picked = answers[q.id];
                      const answered = typeof picked === 'number';
                      const isRight = picked === q.correctIndex;
                      const reviewDetails = resolvePrerequisiteDetails(
                        [
                          {
                            lessonId: q.reviewLessonId,
                            kind: 'recommended',
                            reason: '',
                          },
                        ],
                        courseId,
                      )[0];
                      return (
                        <div key={q.id} className="entry-path-question">
                          <p>
                            <strong>
                              <Inline text={q.question} />
                            </strong>
                          </p>
                          <div className="entry-path-options">
                            {q.options.map((opt, idx) => (
                              <button
                                key={opt}
                                type="button"
                                className="entry-path-opt"
                                aria-pressed={picked === idx}
                                onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                              >
                                <Inline text={opt} />
                              </button>
                            ))}
                          </div>
                          {answered && (
                            <p className="entry-path-feedback" data-correct={isRight || undefined}>
                              {isRight ? 'Boa! ' : 'Vale revisar: '}
                              <Inline text={q.explanation} />{' '}
                              {reviewDetails && (
                                <Link to={reviewDetails.targetUrl}>
                                  Revisar {reviewDetails.title}
                                </Link>
                              )}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </details>
              )}
            </>
          )}
          <div className="entry-path-footer-link">
            <Link to="/aulas/fundamentos">
              {compact
                ? 'Revisar base comum em Fundamentos ou ver particularidades na página do curso'
                : 'Se bater dúvida durante o percurso, visite a base comum em Fundamentos'}
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}

export function LessonPrerequisiteBanner({
  lessonId,
  courseId,
}: {
  lessonId: string;
  courseId: string;
}) {
  const links = getLessonPrerequisites(lessonId);
  const store = useLessonStore();
  const [mode, setMode] = useEntryPath(courseId);

  if (links.length === 0) return null;

  const resolved = resolvePrerequisiteDetails(links, courseId);
  const pendingRequired = resolved.filter(
    (item) => item.kind === 'required' && !store.lessons[item.lessonId]?.done,
  );
  const pendingRecommended = resolved.filter(
    (item) => item.kind === 'recommended' && !store.lessons[item.lessonId]?.done,
  );

  if (pendingRequired.length === 0 && pendingRecommended.length === 0) return null;

  return (
    <aside className="lesson-prereq-banner" aria-label="Pré-requisitos e recomendações desta aula">
      <div className="lesson-prereq-head">
        <p>
          <PiWarningCircle aria-hidden="true" />
          <strong>Antes desta aula</strong>
          {mode === 'basico'
            ? ' (modo Já conheço o básico ativo)'
            : ' (acesso livre — não bloqueia)'}
        </p>
        <button
          type="button"
          className="lesson-prereq-toggle"
          onClick={() => setMode(mode === 'zero' ? 'basico' : 'zero')}
        >
          {mode === 'zero' ? 'Mudar para: Já conheço o básico' : 'Voltar para: Começando do zero'}
        </button>
      </div>

      {pendingRequired.length > 0 && (
        <div className="lesson-prereq-group">
          <span className="lesson-prereq-tag" data-kind="required">
            Pré-requisito
          </span>
          <ul>
            {pendingRequired.map((item) => (
              <li key={item.lessonId}>
                <Link to={item.targetUrl}>{item.title}</Link> — <Inline text={item.reason} />
              </li>
            ))}
          </ul>
        </div>
      )}

      {pendingRecommended.length > 0 && (
        <div className="lesson-prereq-group">
          <span className="lesson-prereq-tag" data-kind="recommended">
            Recomendado antes
          </span>
          <ul>
            {pendingRecommended.map((item) => (
              <li key={item.lessonId}>
                <Link to={item.targetUrl}>{item.title}</Link> — <Inline text={item.reason} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}
