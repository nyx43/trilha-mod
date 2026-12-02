import { useEffect, useRef, useState, type Ref } from 'react';
import { Link } from 'react-router-dom';
import { Inline, plain } from '../components/Guide/inline';
import MainLayout from '../components/layouts/MainLayout';
import { personalizedPath } from '../lessons/personalized';
import {
  webExamQuestions,
  webExamTopics,
  type AnswerIndex,
  type WebExamTopic,
} from '../simuladoWeb/questions';
import { webExamReviewPath, webExamTitle } from '../simuladoWeb/route';
import '../components/Guide/guide.css';
import '../components/Lesson/lesson.css';
import './web-exam.css';

const storageKey = 'trilha:simulado-web:v1';
const questions = webExamQuestions;
const topics = Object.keys(webExamTopics) as WebExamTopic[];

type Answers = Partial<Record<string, AnswerIndex>>;

interface Attempt {
  answers: Answers;
  questionIndex: number;
  submitted: boolean;
}

const newAttempt: Attempt = { answers: {}, questionIndex: 0, submitted: false };

function readAttempt(): Attempt {
  try {
    const stored = localStorage.getItem(storageKey);
    if (!stored) return newAttempt;

    const { answers, questionIndex, submitted } = JSON.parse(stored) as Partial<Attempt>;
    if (!answers || typeof answers !== 'object') return newAttempt;

    const restored: Answers = {};
    for (const question of questions) {
      const option = answers[question.id];
      if (option === 0 || option === 1 || option === 2 || option === 3) {
        restored[question.id] = option;
      }
    }

    return {
      answers: restored,
      questionIndex:
        typeof questionIndex === 'number' &&
        Number.isInteger(questionIndex) &&
        questionIndex >= 0 &&
        questionIndex < questions.length
          ? questionIndex
          : 0,
      submitted: submitted === true,
    };
  } catch {
    return newAttempt;
  }
}

function optionLabel(index: number) {
  return String.fromCharCode(65 + index);
}

function ExamResults({
  answers,
  headingRef,
  onRestart,
}: {
  answers: Answers;
  headingRef: Ref<HTMLHeadingElement>;
  onRestart: () => void;
}) {
  const review = questions.map((question, index) => ({
    ...question,
    number: index + 1,
    chosen: answers[question.id],
    wasCorrect: answers[question.id] === question.correct,
  }));
  const score = review.filter(({ wasCorrect }) => wasCorrect).length;
  const unanswered = review.filter(({ chosen }) => chosen === undefined).length;
  const incorrect = questions.length - score - unanswered;

  return (
    <div className="web-exam-results">
      <section className="web-exam-panel" aria-labelledby="web-exam-result">
        <h2 id="web-exam-result" ref={headingRef} tabIndex={-1}>
          Resultado do simulado
        </h2>
        <p className="web-exam-score">
          <strong>
            {score} de {questions.length}
          </strong>{' '}
          acertos ({Math.round((score / questions.length) * 100)}%)
        </p>
        <p className="web-exam-muted">
          {incorrect} {incorrect === 1 ? 'errada' : 'erradas'} · {unanswered} em branco
        </p>
        <h3>Desempenho por assunto</h3>
        <ul className="web-exam-breakdown">
          {topics.map((topic) => {
            const group = review.filter((question) => question.topic === topic);
            const correct = group.filter(({ wasCorrect }) => wasCorrect).length;
            return (
              <li key={topic}>
                <a href={`#gabarito-${topic}`}>{webExamTopics[topic]}</a>
                <span>
                  {correct}/{group.length} acertos
                </span>
              </li>
            );
          })}
        </ul>
        <div className="web-exam-actions">
          <button className="lesson-button" type="button" onClick={onRestart}>
            Refazer simulado
          </button>
          <Link className="lesson-button-quiet" to={webExamReviewPath}>
            Revisar as aulas da prova
          </Link>
        </div>
      </section>
      <section aria-labelledby="web-exam-answer-key">
        <h2 id="web-exam-answer-key">Gabarito comentado</h2>
        {topics.map((topic) => (
          <section
            className="web-exam-review-topic"
            key={topic}
            aria-labelledby={`gabarito-${topic}`}
          >
            <h3 id={`gabarito-${topic}`}>{webExamTopics[topic]}</h3>
            <ol>
              {review
                .filter((question) => question.topic === topic)
                .map((question) => (
                  <li key={question.id} className="web-exam-review-item">
                    <div className="web-exam-review-heading">
                      <h4>
                        {question.number}. <Inline text={question.prompt} />
                      </h4>
                      <span className={question.wasCorrect ? 'web-exam-correct' : 'web-exam-muted'}>
                        {question.wasCorrect
                          ? 'Correta'
                          : question.chosen === undefined
                          ? 'Em branco'
                          : 'Incorreta'}
                      </span>
                    </div>
                    {question.chosen !== undefined && !question.wasCorrect && (
                      <p className="web-exam-muted">
                        <strong>Sua resposta</strong> · {optionLabel(question.chosen)}.{' '}
                        <Inline text={question.options[question.chosen]} />
                      </p>
                    )}
                    <p>
                      <strong>
                        {question.wasCorrect ? 'Sua resposta correta' : 'Resposta correta'}
                      </strong>{' '}
                      · {optionLabel(question.correct)}.{' '}
                      <Inline text={question.options[question.correct]} />
                    </p>
                    <p className="web-exam-explanation">
                      <Inline text={question.explanation} />
                    </p>
                  </li>
                ))}
            </ol>
          </section>
        ))}
      </section>
    </div>
  );
}

export default function WebExamPage() {
  const [attempt, setAttempt] = useState(readAttempt);
  const [confirming, setConfirming] = useState(false);
  const focusNext = useRef(false);
  const questionHeading = useRef<HTMLHeadingElement>(null);
  const confirmationHeading = useRef<HTMLHeadingElement>(null);
  const resultsHeading = useRef<HTMLHeadingElement>(null);
  const { answers, questionIndex, submitted } = attempt;
  const question = questions[questionIndex];
  const answered = Object.keys(answers).length;
  const remaining = questions.length - answered;

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(attempt));
    } catch {
      // The current attempt is still available when browser storage is blocked.
    }
  }, [attempt]);

  useEffect(() => {
    if (!focusNext.current) return;
    focusNext.current = false;
    (submitted
      ? resultsHeading
      : confirming
      ? confirmationHeading
      : questionHeading
    ).current?.focus();
  }, [attempt, confirming, submitted]);

  function goTo(index: number) {
    focusNext.current = true;
    setConfirming(false);
    setAttempt((current) => ({ ...current, questionIndex: index }));
  }

  function requestSubmission() {
    if (confirming) {
      confirmationHeading.current?.focus();
      return;
    }
    focusNext.current = true;
    setConfirming(true);
  }

  function submitAttempt() {
    focusNext.current = true;
    setConfirming(false);
    setAttempt((current) => ({ ...current, submitted: true }));
  }

  return (
    <MainLayout>
      <div className="guide-page web-exam">
        <header className="guide-hero">
          <nav className="guide-crumbs" aria-label="Você está em">
            <ol>
              <li>
                <Link to={personalizedPath}>Personalizado</Link>
              </li>
              <li>
                <Link to={webExamReviewPath}>Revisão para a prova</Link>
              </li>
              <li aria-current="page">Simulado</li>
            </ol>
          </nav>
          <h1>{webExamTitle}</h1>
          {!submitted && (
            <p className="guide-summary">
              {questions.length} questões de múltipla escolha baseadas no Kahoot e nos slides.
              Responda no seu ritmo e confira o gabarito comentado ao entregar.
            </p>
          )}
        </header>

        {submitted ? (
          <ExamResults
            answers={answers}
            headingRef={resultsHeading}
            onRestart={() => {
              focusNext.current = true;
              setAttempt(newAttempt);
            }}
          />
        ) : (
          <div className="web-exam-layout">
            <section className="web-exam-panel" aria-labelledby="web-exam-question">
              <p className="web-exam-question-meta">
                <span>
                  Questão {questionIndex + 1} de {questions.length}
                </span>
                <span>{webExamTopics[question.topic]}</span>
              </p>
              <h2 id="web-exam-question" ref={questionHeading} tabIndex={-1}>
                <Inline text={question.prompt} />
              </h2>
              <fieldset
                className="web-exam-options"
                aria-labelledby="web-exam-question"
                key={question.id}
              >
                {question.options.map((option, index) => {
                  const optionIndex = index as AnswerIndex;
                  const selected = answers[question.id] === optionIndex;
                  return (
                    <label key={option} className="web-exam-option" data-selected={selected}>
                      <input
                        type="radio"
                        name={question.id}
                        checked={selected}
                        onChange={() =>
                          setAttempt((current) => ({
                            ...current,
                            answers: { ...current.answers, [question.id]: optionIndex },
                          }))
                        }
                      />
                      <span>
                        <span className="web-exam-letter">{optionLabel(index)}.</span>{' '}
                        <Inline text={option} />
                      </span>
                    </label>
                  );
                })}
              </fieldset>
              <div className="web-exam-actions">
                <button
                  className="lesson-button-quiet"
                  type="button"
                  disabled={questionIndex === 0}
                  onClick={() => goTo(questionIndex - 1)}
                >
                  Anterior
                </button>
                <button
                  className="lesson-button"
                  type="button"
                  onClick={
                    questionIndex === questions.length - 1
                      ? requestSubmission
                      : () => goTo(questionIndex + 1)
                  }
                >
                  {questionIndex === questions.length - 1 ? 'Revisar e entregar' : 'Próxima'}
                </button>
              </div>
            </section>
            <aside
              className="web-exam-panel web-exam-navigation"
              aria-labelledby="web-exam-navigation"
            >
              <h2 id="web-exam-navigation">Questões</h2>
              <p className="web-exam-muted" aria-live="polite">
                {answered} de {questions.length} respondidas
              </p>
              <progress aria-label="Questões respondidas" value={answered} max={questions.length} />
              {confirming ? (
                <div className="web-exam-confirm">
                  <h3 ref={confirmationHeading} tabIndex={-1}>
                    {remaining === 0
                      ? 'Tudo respondido'
                      : remaining === 1
                      ? 'Falta 1 questão'
                      : `Faltam ${remaining} questões`}
                  </h3>
                  <p>
                    {remaining === 0
                      ? 'Você já pode entregar e ver o gabarito.'
                      : 'As respostas em branco valem zero.'}
                  </p>
                  {remaining > 0 && (
                    <button
                      className="lesson-button-quiet"
                      type="button"
                      onClick={() =>
                        goTo(questions.findIndex(({ id }) => answers[id] === undefined))
                      }
                    >
                      Ir à primeira pendente
                    </button>
                  )}
                  <button className="lesson-button" type="button" onClick={submitAttempt}>
                    {remaining === 0 ? 'Confirmar entrega' : 'Entregar assim'}
                  </button>
                  {remaining === 0 && (
                    <button
                      className="lesson-button-quiet"
                      type="button"
                      onClick={() => goTo(questionIndex)}
                    >
                      Continuar revisando
                    </button>
                  )}
                </div>
              ) : (
                <button className="lesson-button" type="button" onClick={requestSubmission}>
                  Entregar simulado
                </button>
              )}
              <ol className="web-exam-question-grid">
                {questions.map(({ id, prompt }, index) => {
                  const hasAnswer = answers[id] !== undefined;
                  return (
                    <li key={id}>
                      <button
                        type="button"
                        data-answered={hasAnswer}
                        aria-current={questionIndex === index ? 'step' : undefined}
                        aria-label={`Questão ${index + 1}, ${
                          hasAnswer ? 'respondida' : 'pendente'
                        }`}
                        title={plain(prompt)}
                        onClick={() => goTo(index)}
                      >
                        {index + 1}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </aside>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
