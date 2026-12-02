import {
  PiArrowRight,
  PiBookmarkSimple,
  PiBookmarkSimpleFill,
  PiCheckBold,
  PiClock,
  PiStar,
  PiStarFill,
} from 'react-icons/pi';
import { Link, Navigate, useParams } from 'react-router-dom';
import MainLayout from '../components/layouts/MainLayout';
import { FeedbackDialog } from '../components/Feedback/FeedbackDialog';
import { EntryPathPanel } from '../components/Lesson/EntryPathPanel';
import { Review } from '../components/Lesson/Review';
import { mainRoadmapsData } from '../components/MainRoadmaps/mainRoadmapsData';
import { courseLessons, findCourse, findLesson, lessonUrl } from '../lessons';
import {
  isPersonalizedCourse,
  isSemesterCourse,
  personalizedPath,
  personalizedSemesterId,
  personalizedTailwindId,
} from '../lessons/personalized';
import {
  getLessonPrerequisites,
  resolvePrerequisiteDetails,
  type PrerequisiteLink,
} from '../lessons/prerequisites';
import { Inline } from '../components/Guide/inline';
import { lessonScore, useLessonStore } from '../lessons/progress';
import { toggleFavoriteCourse, toggleSavedLesson, useBookmarks } from '../offline/bookmarks';
import '../components/Guide/guide.css';
import '../components/Lesson/lesson.css';

export default function LessonCoursePage() {
  const { trilha } = useParams();
  const course = findCourse(trilha);
  const store = useLessonStore();
  const bookmarks = useBookmarks();

  if (trilha === personalizedSemesterId) {
    return <Navigate to={`${personalizedPath}#${personalizedSemesterId}`} replace />;
  }

  if (!course) {
    return (
      <MainLayout>
        <section className="site-empty">
          <p className="home-eyebrow">Curso não encontrado</p>
          <h1>Esta trilha ainda não tem aulas, ou mudou de nome</h1>
          <p>Veja os cursos disponíveis e continue de onde parou.</p>
          <Link className="home-button home-button-primary" to="/aulas">
            Ver todos os cursos
          </Link>
        </section>
      </MainLayout>
    );
  }

  const ordered = courseLessons(course);
  const finished = ordered.filter((lesson) => store.lessons[lesson.id]?.done).length;
  const resume = ordered.find((lesson) => !store.lessons[lesson.id]?.done) || ordered[0];
  const started = ordered.some((lesson) => store.lessons[lesson.id]);
  const audience = mainRoadmapsData.find((roadmap) => roadmap.id === course.id)?.audience;
  const standalone = isSemesterCourse(course.id) || course.id === personalizedTailwindId;
  const summary = standalone
    ? resume.summary
    : audience || 'Estude no seu ritmo. Seu progresso fica salvo neste navegador.';
  const duration = ordered.reduce((sum, lesson) => sum + lesson.minutes, 0);
  const startLabel = started ? `Continuar: ${resume.title}` : 'Começar pela primeira aula';
  const lessonLabel = started ? 'Continuar aula' : 'Começar aula';
  let number = 0;

  return (
    <MainLayout>
      <div className="guide-page lessons-index course-index">
        <header className="guide-hero">
          <nav className="guide-crumbs" aria-label="Você está em">
            <ol>
              <li>
                <Link to="/">Início</Link>
              </li>
              <li>
                {isPersonalizedCourse(course.id) ? (
                  <Link to={personalizedPath}>Personalizado</Link>
                ) : (
                  <Link to="/aulas">Aulas</Link>
                )}
              </li>
              <li>{course.title}</li>
            </ol>
          </nav>
          <h1>{course.title}</h1>
          <p className="guide-summary">{summary}</p>
          <ul className="guide-facts">
            <li>{ordered.length === 1 ? '1 aula' : `${ordered.length} aulas`}</li>
            <li>
              <PiClock aria-hidden="true" />{' '}
              {standalone
                ? `${duration} min`
                : `cerca de ${Math.max(1, Math.round(duration / 60))} h de aula`}
            </li>
            <li>
              {finished} de {ordered.length} concluídas
            </li>
          </ul>
          <div className="lessons-actions">
            <Link className="lesson-button" to={lessonUrl(resume.id, course.id)}>
              {finished === ordered.length
                ? standalone
                  ? 'Rever aula'
                  : 'Rever a primeira aula'
                : standalone
                ? lessonLabel
                : startLabel}
              <PiArrowRight aria-hidden="true" />
            </Link>
            <button
              type="button"
              className={
                bookmarks.favoriteCourses[course.id] ? 'lesson-button' : 'lesson-button-quiet'
              }
              aria-pressed={Boolean(bookmarks.favoriteCourses[course.id])}
              onClick={() => toggleFavoriteCourse(course.id)}
            >
              {bookmarks.favoriteCourses[course.id] ? (
                <PiStarFill aria-hidden="true" />
              ) : (
                <PiStar aria-hidden="true" />
              )}
              <span>
                {bookmarks.favoriteCourses[course.id] ? 'Matéria favorita' : 'Favoritar matéria'}
              </span>
            </button>
            {!standalone && (
              <Link className="lesson-button-quiet" to={`/roadmap/${course.id}`}>
                Ver mapa da trilha
              </Link>
            )}
            <FeedbackDialog
              triggerLabel="Avaliar / relatar"
              triggerClassName="lesson-button-quiet"
              courseId={course.id}
              courseTitle={course.title}
            />
          </div>
        </header>

        <details className="study-disclosure course-support">
          <summary>Orientação, revisão e prática extra</summary>
          {course.id !== 'fundamentos' && <EntryPathPanel courseId={course.id} />}
          <aside className="lesson-prereq-banner" aria-label="Prática profissional por carreira">
            <p className="lesson-prereq-text">
              Quer conectar esta trilha a cenários ambíguos, comparação de alternativas e decisão
              baseada em evidências?{' '}
              <Link to="/carreiras/resolucao-de-problemas">Ver mapa por carreira</Link> ·{' '}
              <Link to="/aulas/freelancer/reservas">Simulação Agenda de salas</Link>.
            </p>
          </aside>

          <Review />
        </details>

        <section aria-labelledby="modules-title">
          <h2 id="modules-title" className="lessons-modules-title">
            Aulas por módulo
          </h2>
          <ol className="lessons-modules">
            {course.modules.map((module) => {
              const moduleIds = new Set(module.lessonIds);
              const prerequisites = new Map<string, PrerequisiteLink>();
              for (const item of module.lessonIds.flatMap(getLessonPrerequisites)) {
                if (moduleIds.has(item.lessonId)) continue;
                if (!prerequisites.has(item.lessonId) || item.kind === 'required')
                  prerequisites.set(item.lessonId, item);
              }
              const preparation = resolvePrerequisiteDetails(
                [...prerequisites.values()],
                course.id,
              );
              const lastLesson = module.lessonIds[module.lessonIds.length - 1];
              const lastSubjectLesson = [...module.lessonIds]
                .reverse()
                .find((id) => !id.startsWith('ia-'));
              const outcome = findLesson(lastSubjectLesson ?? lastLesson)?.objectives[0];

              return (
                <li key={module.title}>
                  <h3>
                    {module.title}
                    {module.optional && <span className="lessons-optional">Opcional</span>}
                  </h3>
                  {(module.description || outcome || preparation.length > 0) && (
                    <details className="study-disclosure module-details">
                      <summary>Objetivos e preparação</summary>
                      <div className="lesson-module-overview">
                        {module.description && (
                          <p>
                            <Inline text={module.description} />
                          </p>
                        )}
                        {outcome && (
                          <p>
                            <strong>Ao final</strong> · <Inline text={outcome} />
                          </p>
                        )}
                        {preparation.length > 0 && (
                          <p>
                            <strong>Prepare-se com</strong>{' '}
                            {preparation.map(({ lessonId, targetUrl, title, kind }, index) => (
                              <span key={lessonId}>
                                {index > 0 && ' · '}
                                <Link className="lesson-trail-link" to={targetUrl}>
                                  {title}
                                </Link>
                                {kind === 'recommended' && ' (revisão sugerida)'}
                              </span>
                            ))}
                          </p>
                        )}
                      </div>
                    </details>
                  )}
                  <ol className="lessons-list">
                    {module.lessonIds.map((id) => {
                      const lesson = findLesson(id);
                      if (!lesson) return null;
                      number++;
                      const record = store.lessons[lesson.id];
                      const score = lessonScore(record);
                      const saved = Boolean(bookmarks.savedLessons[lesson.id]);
                      return (
                        <li
                          key={lesson.id}
                          className="study-item-row"
                          data-done={record?.done ? true : undefined}
                        >
                          <Link to={lessonUrl(lesson.id, course.id)}>
                            <span className="lessons-number" aria-hidden="true">
                              {record?.done ? <PiCheckBold /> : String(number).padStart(2, '0')}
                            </span>
                            <span className="lessons-text">
                              <strong>{lesson.title}</strong>
                              <span>{lesson.summary}</span>
                              <small>
                                {lesson.minutes} min
                                {record?.done
                                  ? ` · concluída${
                                      score.total
                                        ? `, ${score.correct}/${score.total} de primeira`
                                        : ''
                                    }`
                                  : record
                                  ? ' · em andamento'
                                  : ''}
                              </small>
                            </span>
                            {record?.done && <span className="sr-only">, concluída</span>}
                          </Link>
                          <button
                            type="button"
                            className="study-icon-action"
                            aria-pressed={saved}
                            aria-label={
                              saved
                                ? `Remover ${lesson.title} das aulas salvas`
                                : `Salvar aula ${lesson.title}`
                            }
                            onClick={() => toggleSavedLesson(lesson.id, course.id)}
                          >
                            {saved ? (
                              <PiBookmarkSimpleFill aria-hidden="true" />
                            ) : (
                              <PiBookmarkSimple aria-hidden="true" />
                            )}
                            <span>{saved ? 'Salva' : 'Salvar'}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </MainLayout>
  );
}
