import { PiArrowRight } from 'react-icons/pi';
import { Link } from 'react-router-dom';
import MainLayout from '../components/layouts/MainLayout';
import { developmentExperiments } from '../lessons/development';
import '../components/Guide/guide.css';
import '../components/Lesson/lesson.css';

export default function DevelopmentPage() {
  return (
    <MainLayout>
      <div className="guide-page lessons-index">
        <header className="guide-hero">
          <nav className="guide-crumbs" aria-label="Você está em">
            <ol>
              <li>
                <Link to="/">Início</Link>
              </li>
              <li>Em desenvolvimento</li>
            </ol>
          </nav>
          <h1>Em desenvolvimento</h1>
          <p className="guide-summary">Ferramentas e práticas que ainda estão em validação.</p>
        </header>

        <ul className="lessons-tools-grid">
          {developmentExperiments.map(({ title, description, path, action }) => (
            <li key={path} className="lessons-tool-card">
              <h2>{title}</h2>
              <p>{description}</p>
              <Link className="lesson-button" to={path}>
                {action} <PiArrowRight aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </MainLayout>
  );
}
