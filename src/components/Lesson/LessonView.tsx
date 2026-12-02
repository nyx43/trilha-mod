import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import {
  PiArrowLeft,
  PiArrowRight,
  PiArrowUpRight,
  PiBookmarkSimple,
  PiBookmarkSimpleFill,
  PiCheckBold,
} from 'react-icons/pi';
import { Link } from 'react-router-dom';
import { activityKey, LessonPlace, lessonUrl } from '../../lessons';
import publishedSectionOrder from '../../lessons/publishedSectionOrder.json';
import {
  isPersonalizedCourse,
  isSemesterCourse,
  personalizedPath,
  personalizedSemesterId,
} from '../../lessons/personalized';
import { resolveSectionPosition, sectionPosition } from '../../lessons/sectionPosition';
import {
  cardKey,
  enrollCards,
  lessonScore,
  localDay,
  useLessonRecord,
} from '../../lessons/progress';
import { toggleSavedLesson, touchRecentLesson, useBookmarks } from '../../offline/bookmarks';
import { FeedbackDialog } from '../Feedback/FeedbackDialog';
import { LessonContent, LessonMeta } from '../../lessons/types';
import { persistenceLessonId, persistencePracticeSection } from '../../lessons/persistencePilot';
import { Checklist } from '../Guide/Checklist';
import { Inline } from '../Guide/inline';
import { NarrationProvider } from '../../narration/controller';
import { NarrationBlockButton, NarrationPlayer } from '../../narration/NarrationPlayer';
import { isTutorEnabled, OFFLINE_APP_BUILD } from '../../runtime/mode';
import { LessonContext } from './context';
import { LessonPrerequisiteBanner } from './EntryPathPanel';
import { Flashcards } from './Flashcards';
import { LessonBlockView } from './LessonBlock';
import { PersistencePilot } from './PersistencePilot';
import {
  closingId,
  LessonSectionDisclosure,
  LessonSectionLinks,
  LessonSectionPager,
  useLessonSection,
} from './LessonSectionNavigation';
import '../Guide/guide.css';
import './lesson.css';

const legacySectionOrder: Record<string, string[]> = publishedSectionOrder;
const LazyLessonTutor = OFFLINE_APP_BUILD
  ? null
  : lazy(() => import('../../tutor/LessonTutor').then((m) => ({ default: m.LessonTutor })));

export function LessonView({
  lesson,
  place,
  minimal = false,
}: {
  lesson: LessonMeta;
  place: LessonPlace;
  minimal?: boolean;
}) {
  const [content, setContent] = useState<LessonContent | null>(null);
  const [failed, setFailed] = useState(false);
  const [record, update] = useLessonRecord(lesson.id);
  const bookmarks = useBookmarks();
  const isSaved = Boolean(bookmarks.savedLessons[lesson.id]);
  const [showFullClassic, setShowAll] = useState(false);
  const showAll = minimal || showFullClassic;
  const lessonContainerRef = useRef<HTMLElement>(null);
  const { course, previous, next } = place;
  const trailGroup = course.groups[lesson.id] || lesson.groupIds[0];
  const practiceMapId = isSemesterCourse(course.id) ? personalizedSemesterId : course.id;
  const hasPersistencePilot = lesson.id === persistenceLessonId;

  useEffect(() => {
    touchRecentLesson(lesson.id, course.id);
  }, [lesson.id, course.id]);

  useEffect(() => {
    let current = true;
    setContent(null);
    setFailed(false);
    setShowAll(false);
    lesson
      .load()
      .then((module) => current && setContent(module.content))
      .catch(() => current && setFailed(true));
    return () => {
      current = false;
    };
  }, [lesson]);

  const sections = useMemo(() => content?.sections || [], [content]);
  const total = sections.length + 1;
  const ids = useMemo(() => [...sections.map((section) => section.id), closingId], [sections]);
  const originalIds = legacySectionOrder[lesson.id];
  const legacyIds = originalIds && [...originalIds, closingId];
  const reached = resolveSectionPosition(ids, record?.position, record?.reached, legacyIds);
  const done = !!record?.done;
  const activityIds = useMemo(
    () =>
      new Set(
        sections.flatMap(({ blocks }) =>
          blocks.flatMap(({ activityId }) => (activityId ? [activityId] : [])),
        ),
      ),
    [sections],
  );
  const score = lessonScore(record, activityIds);
  const percent = done ? 100 : Math.round((reached / total) * 100);
  const pages = [...sections, { id: closingId, title: 'Fechamento' }];
  const navigation = useLessonSection(content ? ids : [], reached, showAll);
  const includeIntro = showAll || navigation.index === 0;
  const showClosing = showAll || navigation.id === closingId;
  const displayedSections = showAll
    ? sections
    : sections.slice(navigation.index, navigation.index + 1);

  function openSection(index: number) {
    if (index > navigation.index && index > reached && !done) {
      update((previous) =>
        resolveSectionPosition(ids, previous.position, previous.reached, legacyIds) >= index
          ? previous
          : { ...previous, reached: index, position: sectionPosition(ids, index) },
      );
    }
    navigation.openSection(index);
  }

  function complete() {
    if (!content) return;
    update((previous) =>
      previous.done
        ? previous
        : {
            ...previous,
            reached: total - 1,
            position: sectionPosition(ids, total - 1),
            done: localDay(),
            doneRevision: content.revision ?? 1,
          },
    );
    enrollCards(content.cards.map((card) => cardKey(lesson.id, card.id)));
  }

  const sectionLinks = (
    <LessonSectionLinks
      sections={pages}
      navigation={navigation}
      reached={reached}
      showAll={showAll}
      done={done}
    />
  );

  const lessonTools = (
    <div className="lesson-header-tools">
      <button
        type="button"
        className={isSaved ? 'lesson-button' : 'lesson-button-quiet'}
        aria-pressed={isSaved}
        onClick={() => toggleSavedLesson(lesson.id, course.id)}
      >
        {isSaved ? (
          <PiBookmarkSimpleFill aria-hidden="true" />
        ) : (
          <PiBookmarkSimple aria-hidden="true" />
        )}
        <span>{isSaved ? 'Aula salva' : 'Salvar aula'}</span>
      </button>
      <FeedbackDialog
        triggerLabel="Avaliar / relatar"
        triggerClassName="lesson-button-quiet"
        lessonId={lesson.id}
        lessonTitle={lesson.title}
        courseId={course.id}
        courseTitle={course.title}
        sectionId={sections[navigation.index]?.id}
      />
    </div>
  );

  const lessonInfo = (
    <>
      <div className="lesson-objectives">
        <p>Ao final, você vai conseguir</p>
        <ul>
          {lesson.objectives.map((objective) => (
            <li key={objective}>{objective}</li>
          ))}
        </ul>
      </div>
      <ul className="guide-facts">
        <li>Para quem está começando</li>
        <li>Progresso salvo neste navegador</li>
        <li>
          Revisado em{' '}
          <time dateTime={lesson.updatedAt}>
            {new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long' }).format(
              new Date(`${lesson.updatedAt}T12:00:00`),
            )}
          </time>
        </li>
      </ul>
    </>
  );

  return (
    <NarrationProvider
      lesson={lesson}
      content={content}
      containerRef={lessonContainerRef}
      scopeKey={lesson.id}
      hasMoreHiddenSections={!showAll && navigation.index < total - 1}
    >
      <LessonContext.Provider value={{ lessonId: lesson.id, revision: content?.revision }}>
        <article
          ref={lessonContainerRef}
          className="guide-page lesson-page"
          data-study-interface={minimal ? 'minimal' : 'classic'}
          aria-labelledby="lesson-title"
        >
          <header
            className="guide-hero lesson-hero"
            data-narration-clip={includeIntro ? 'header' : undefined}
          >
            <div className="lesson-heading-nav">
              <nav className="guide-crumbs" aria-label="Você está em">
                <ol>
                  {!minimal && (
                    <li>
                      <Link to="/">Início</Link>
                    </li>
                  )}
                  <li>
                    {isPersonalizedCourse(course.id) ? (
                      <Link to={personalizedPath}>Personalizado</Link>
                    ) : (
                      <Link to={`/aulas/${course.id}`}>Aulas de {course.title}</Link>
                    )}
                  </li>
                  {!minimal && <li>{place.module.title}</li>}
                </ol>
              </nav>
            </div>
            <p className="lesson-number">
              Aula {place.number} de {place.total} · {course.title} · {lesson.minutes} min
            </p>
            <h1 id="lesson-title" data-narration-field="title">
              {lesson.title}
            </h1>
            <p className="guide-summary" data-narration-field="summary">
              {lesson.summary}
            </p>
            {content && includeIntro && (
              <div className="narration-clip-controls">
                <NarrationBlockButton clipId="header" label="Ouvir apresentação" />
              </div>
            )}
            {!minimal && lessonTools}
            {!minimal && lessonInfo}
            <div className="lesson-progress">
              <div className="lesson-progress-bar" aria-hidden="true">
                <span style={{ width: `${percent}%` }} />
              </div>
              <p>
                {done ? 'Aula concluída' : `${percent}% da aula`}
                {score.total > 0 &&
                  ` · ${score.correct} de ${score.total} atividades certas de primeira`}
              </p>
              <progress
                className="sr-only"
                max={100}
                value={percent}
                aria-label="Progresso na aula"
              />
            </div>
          </header>

          <div className="guide-layout">
            <nav className="guide-toc lesson-toc" aria-label="Nesta aula">
              <p className="guide-toc-title" aria-hidden="true">
                Nesta aula
              </p>
              {content && (
                <>
                  {sectionLinks}
                  {!minimal && (
                    <label className="option-check lesson-show-all">
                      <input
                        type="checkbox"
                        checked={showAll}
                        onChange={(event) => setShowAll(event.target.checked)}
                      />
                      Mostrar a aula inteira
                    </label>
                  )}
                </>
              )}
            </nav>

            {minimal && content && (
              <LessonSectionDisclosure
                sections={pages}
                navigation={navigation}
                reached={reached}
                showAll={showAll}
                done={done}
              />
            )}
            <div className="guide-body lesson-body">
              {failed ? (
                <div className="guide-failed" role="alert">
                  <p>Não foi possível carregar esta aula. Verifique a conexão e tente de novo.</p>
                  <button type="button" onClick={() => window.location.reload()}>
                    Recarregar
                  </button>
                </div>
              ) : !content ? (
                <div role="status" aria-label="Carregando aula">
                  <div className="roadmap-skeleton" />
                  <div className="roadmap-skeleton" />
                </div>
              ) : (
                <>
                  <NarrationPlayer
                    collapsible={minimal}
                    sectionId={showAll ? undefined : navigation.id}
                    includeIntro={includeIntro}
                  />
                  {!minimal && (
                    <LessonPrerequisiteBanner lessonId={lesson.id} courseId={course.id} />
                  )}
                  {includeIntro && hasPersistencePilot && <PersistencePilot id="diagnostico" />}
                  {includeIntro && (
                    <p className="lesson-hook" data-narration-clip="hook">
                      <span data-narration-field="text">
                        <Inline text={content.hook} />
                      </span>{' '}
                      <NarrationBlockButton clipId="hook" label="Ouvir abertura" />
                    </p>
                  )}
                  {minimal && (
                    <details className="study-disclosure lesson-info">
                      <summary>Sobre esta aula</summary>
                      {lessonTools}
                      {lessonInfo}
                      <LessonPrerequisiteBanner lessonId={lesson.id} courseId={course.id} />
                    </details>
                  )}
                  {displayedSections.map((section, offset) => (
                    <section
                      key={section.id}
                      id={section.id}
                      className="guide-section lesson-section"
                      aria-labelledby={`${section.id}-title`}
                    >
                      <h2
                        id={`${section.id}-title`}
                        tabIndex={-1}
                        data-narration-clip={`${section.id}:heading`}
                      >
                        <span aria-hidden="true">
                          {String((showAll ? offset : navigation.index) + 1).padStart(2, '0')}
                        </span>
                        <span data-narration-field="title">{section.title}</span>
                      </h2>
                      <div className="narration-clip-controls">
                        <NarrationBlockButton
                          clipId={`${section.id}:heading`}
                          label="Ouvir título"
                        />
                      </div>
                      {hasPersistencePilot && section.id === persistencePracticeSection && (
                        <PersistencePilot id="guiado" />
                      )}
                      {section.blocks.map((block, blockIndex) => (
                        <LessonBlockView
                          key={block.activityId ?? blockIndex}
                          block={block}
                          lessonId={lesson.id}
                          activityId={activityKey(section.id, blockIndex)}
                        />
                      ))}
                      {hasPersistencePilot && section.id === persistencePracticeSection && (
                        <PersistencePilot id="livros" />
                      )}
                      {minimal && (
                        <div className="lesson-section-next">
                          <button
                            className="lesson-button-quiet"
                            type="button"
                            onClick={() => openSection(offset + 1)}
                          >
                            {offset + 1 < sections.length
                              ? 'Próxima seção'
                              : 'Ir para o fechamento'}
                          </button>
                        </div>
                      )}
                    </section>
                  ))}
                  {showClosing && (
                    <section
                      id={closingId}
                      className="guide-section lesson-section lesson-closing"
                      aria-labelledby={`${closingId}-title`}
                    >
                      <h2
                        id={`${closingId}-title`}
                        tabIndex={-1}
                        data-narration-clip="fechamento:heading"
                      >
                        <span aria-hidden="true">{String(total).padStart(2, '0')}</span>
                        <span data-narration-field="title">Fechamento</span>
                      </h2>
                      <div className="narration-clip-controls">
                        <NarrationBlockButton clipId="fechamento:heading" label="Ouvir título" />
                      </div>
                      <div className="lesson-recap" data-narration-clip="fechamento:recap">
                        <div className="narration-heading-row">
                          <h3>O que levar desta aula</h3>
                          <NarrationBlockButton
                            clipId="fechamento:recap"
                            label="Ouvir fechamento"
                          />
                        </div>
                        <ul className="guide-list">
                          {content.recap.map((item, recapIndex) => (
                            <li key={item} data-narration-field={`item:${recapIndex}`}>
                              <Inline text={item} />
                            </li>
                          ))}
                        </ul>
                      </div>
                      {content.cards.length > 0 && (
                        <div className="lesson-recall">
                          <h3>Teste sua memória</h3>
                          <p className="guide-text">
                            Lembrar sem olhar fixa o conteúdo muito mais do que reler. Responda de
                            cabeça antes de virar cada cartão. Ao concluir a aula, eles entram na
                            sua <Link to="/aulas#revisao">revisão espaçada</Link>.
                          </p>
                          <Flashcards
                            cards={content.cards.map((card) => ({
                              key: cardKey(lesson.id, card.id),
                              front: card.front,
                              back: card.back,
                              narrationId: `fechamento:card:${card.id}:front`,
                            }))}
                          />
                        </div>
                      )}
                      <div className="lesson-mission" data-narration-clip="fechamento:mission">
                        <div className="narration-heading-row">
                          <p className="lesson-activity-kind">Missão fora da aula</p>
                          <NarrationBlockButton clipId="fechamento:mission" label="Ouvir missão" />
                        </div>
                        <h3 data-narration-field="title">
                          <Inline text={content.mission.title} />
                        </h3>
                        <p className="guide-text" data-narration-field="text">
                          <Inline text={content.mission.text} />
                        </p>
                        <Checklist
                          guideId={`aula-${lesson.id}`}
                          listId="missao"
                          items={content.mission.steps}
                        />
                        <Link
                          className="lesson-trail-link"
                          to={
                            trailGroup
                              ? `/roadmap/${practiceMapId}#${encodeURIComponent(trailGroup)}`
                              : `/roadmap/${practiceMapId}`
                          }
                        >
                          {isSemesterCourse(course.id)
                            ? 'Registrar a prática no mapa do semestre'
                            : `Registrar a prática na trilha ${course.title}`}{' '}
                          <PiArrowUpRight aria-hidden="true" />
                        </Link>
                      </div>
                      <div className="lesson-complete" data-done={done || undefined}>
                        {done ? (
                          <p role="status">
                            <PiCheckBold aria-hidden="true" /> Aula concluída
                            {score.total > 0 &&
                              `, com ${score.correct} de ${score.total} atividades certas de primeira`}
                            .{next && ' Quando quiser, siga para a próxima.'}
                          </p>
                        ) : (
                          <button type="button" className="lesson-button" onClick={complete}>
                            <PiCheckBold aria-hidden="true" /> Concluir aula
                          </button>
                        )}
                        {done && next && (
                          <Link className="lesson-button" to={lessonUrl(next.id, course.id)}>
                            Próxima aula: {next.title} <PiArrowRight aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </section>
                  )}
                  {content.sources && content.sources.length > 0 && showClosing && (
                    <section className="guide-sources" aria-labelledby="lesson-sources-title">
                      <h2 id="lesson-sources-title">Para ir além</h2>
                      <p className="guide-text">
                        Referências externas para aprofundar. A aula acima já cobre o essencial.
                      </p>
                      <ul>
                        {content.sources.map((source) => (
                          <li key={source.url}>
                            <a href={source.url} target="_blank" rel="noreferrer">
                              {source.title}
                              <PiArrowUpRight aria-hidden="true" />
                              <span className="sr-only"> (abre em nova aba)</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                  {!showAll && (
                    <LessonSectionPager
                      index={navigation.index}
                      sectionCount={sections.length}
                      nextTitle={sections[navigation.index + 1]?.title}
                      onOpen={openSection}
                    />
                  )}
                </>
              )}
            </div>
          </div>

          <footer className="guide-end">
            <nav className="guide-pager" aria-label="Aula anterior e próxima">
              {previous ? (
                <Link to={lessonUrl(previous.id, course.id)} rel="prev">
                  <PiArrowLeft aria-hidden="true" />
                  <span>
                    <small>Aula anterior</small>
                    {previous.title}
                  </span>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link to={lessonUrl(next.id, course.id)} rel="next" className="guide-pager-next">
                  <span>
                    <small>Próxima aula</small>
                    {next.title}
                  </span>
                  <PiArrowRight aria-hidden="true" />
                </Link>
              )}
            </nav>
          </footer>
        </article>
        {content && LazyLessonTutor && isTutorEnabled() && (
          <Suspense fallback={null}>
            <LazyLessonTutor
              key={showAll ? 'all' : navigation.id}
              title={lesson.title}
              summary={lesson.summary}
              hook={content.hook}
              sections={displayedSections}
              suggestedSection={sections[navigation.index]?.id}
            />
          </Suspense>
        )}
      </LessonContext.Provider>
    </NarrationProvider>
  );
}
