import { PiArrowRight } from 'react-icons/pi';
import { Link } from 'react-router-dom';
import MainLayout from '../components/layouts/MainLayout';
import { courses, findLesson, type Course } from '../lessons';
import {
  isSemesterCourse,
  personalizedSemesterId,
  personalizedTailwindId,
} from '../lessons/personalized';
import { webExamPath, webExamTitle } from '../simuladoWeb/route';
import '../components/Guide/guide.css';
import '../components/Lesson/lesson.css';

const entries = [
  {
    id: 'api-react-tailwind',
    title: 'Percurso Web',
    summary:
      'Dos fundamentos da Web ao simulado, com exemplos e exercícios de REST, Node, arquitetura, filas, React e Tailwind.',
    action: 'Abrir Percurso Web',
    url: '/percurso/api-react-tailwind',
  },
  {
    id: 'simulado-desenvolvimento-web',
    title: webExamTitle,
    summary: 'Responda às questões baseadas no Kahoot e nos slides e confira o gabarito comentado.',
    action: 'Fazer o simulado',
    url: webExamPath,
  },
  {
    id: personalizedTailwindId,
    title: 'Tailwind na prática',
    summary: 'Pratique classes utilitárias, layout responsivo e foco por teclado com React e Vite.',
    action: 'Abrir aula',
    url: `/aula/${personalizedTailwindId}`,
  },
];

const semesterSubjects = new Map<string, Course[]>();
for (const course of courses.filter(({ id }) => isSemesterCourse(id))) {
  const subject = course.modules[0].title;
  const group = semesterSubjects.get(subject) ?? [];
  group.push(course);
  semesterSubjects.set(subject, group);
}

export default function PersonalizedPage() {
  return (
    <MainLayout>
      <div className="guide-page lessons-index">
        <header className="guide-hero">
          <h1>Personalizado</h1>
          <p className="guide-summary">Aulas e matérias do seu percurso pessoal.</p>
        </header>
        <ul className="lessons-tools-grid">
          {entries.map(({ id, title, summary, action, url }) => (
            <li className="lessons-tool-card" key={id}>
              <h2>{title}</h2>
              <p>{summary}</p>
              <Link className="lesson-button" to={url}>
                {action} <PiArrowRight aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <section id={personalizedSemesterId} aria-labelledby="semester-title">
          <h2 id="semester-title" className="lessons-modules-title">
            Engenharia de Software 26.2
          </h2>
          {[...semesterSubjects].map(([subject, subjectCourses]) => (
            <div key={subject}>
              <h3 className="lessons-modules-title">{subject}</h3>
              <ul className="lessons-tools-grid">
                {subjectCourses.map((course) => (
                  <li className="lessons-tool-card" key={course.id}>
                    <h4>{course.title}</h4>
                    <p>{findLesson(course.modules[0].lessonIds[0])?.summary}</p>
                    <Link
                      className="lesson-button"
                      to={`/aulas/${course.id}`}
                      aria-label={`Abrir trilha de ${course.title}`}
                    >
                      Abrir trilha <PiArrowRight aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </div>
    </MainLayout>
  );
}
