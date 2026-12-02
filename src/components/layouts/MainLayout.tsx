import { Link } from 'react-router-dom';
import { forkRepositoryUrl } from '../../config/site';
import { DevFlip } from '../../devmode/DevFlip';
import { DevModeToggle } from '../../devmode/DevModeControls';
import { getContentVersion, isOfflineApp } from '../../runtime/mode';
import { personalizedPath } from '../../lessons/personalized';
import { developmentPath } from '../../lessons/development';
import Header from '../Header';
import { useStudyInterface } from '../../learning/useStudyInterface';

type Props = {
  children?: React.ReactNode;
};

export default function MainLayout({ children }: Props) {
  const { minimal } = useStudyInterface();
  return (
    <div className="site-shell" data-interface={minimal ? 'minimal' : 'classic'}>
      <a href="#main-content" className="site-skip-link">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="site-main">
        {children}
      </main>
      <DevFlip id="footer">
        <footer className="site-footer">
          <div className="site-footer-inner">
            <div className="site-footer-brand">
              <img src="/logo.png" alt="Trilha Info" />
              <p>
                Trilhas gratuitas em português para estudar tecnologia com referências abertas,
                prática e projetos.
              </p>
            </div>
            <nav aria-label="Rodapé">
              <ul>
                <li>
                  <Link to="/#trilhas">Trilhas</Link>
                </li>
                <li>
                  <Link to="/aulas">Aulas</Link>
                </li>
                <li>
                  <Link to="/estudando">Estudando</Link>
                </li>
                <li>
                  <Link to={personalizedPath}>Personalizado</Link>
                </li>
                <li>
                  <Link to={developmentPath}>Em desenvolvimento</Link>
                </li>
                <li>
                  <Link to="/guias">Guias</Link>
                </li>
                <li>
                  <Link to="/blog">Blog</Link>
                </li>
                <li>
                  <a href={forkRepositoryUrl} target="_blank" rel="noreferrer">
                    Código no GitHub
                  </a>
                </li>
              </ul>
            </nav>
          </div>
          <p className="site-footer-credits">
            Idealizado por{' '}
            <a target="_blank" rel="noreferrer" href="https://youtube.com/flaviojmendes">
              flaviojmendes
            </a>
            .{' '}
            <span className="site-content-version" data-content-version={getContentVersion()}>
              {isOfflineApp() ? 'App offline' : 'Web'} · conteúdo {getContentVersion()}
            </span>
            <DevModeToggle />
          </p>
        </footer>
      </DevFlip>
    </div>
  );
}
