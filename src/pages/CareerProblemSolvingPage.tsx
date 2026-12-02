import { useEffect, useState } from 'react';
import { PiArrowRight } from 'react-icons/pi';
import { Link } from 'react-router-dom';
import MainLayout from '../components/layouts/MainLayout';
import {
  careerDilemmas,
  CareerLensId,
  careerProfiles,
  problemSolvingStages,
  SeniorityId,
  seniorityLabels,
  seniorityReferenceNote,
} from '../freelancer/careerSkillsMap';
import { bookingPath } from '../freelancer/progress';
import { developmentPath } from '../lessons/development';
import '../components/Guide/guide.css';
import '../components/Lesson/lesson.css';
import '../freelancer/freelancer.css';

export default function CareerProblemSolvingPage() {
  const [careerId, setCareerId] = useState<CareerLensId>('dev');
  const [seniority, setSeniority] = useState<SeniorityId>('junior');
  const [revealedDilemmas, setRevealedDilemmas] = useState<Record<string, boolean>>({});

  useEffect(() => {
    document.title = 'Resolução de Problemas por Carreira · Trilha Info';
  }, []);

  const profile = careerProfiles.find(({ id }) => id === careerId) ?? careerProfiles[0];
  const levelInfo = seniorityLabels[seniority];
  const expected = profile.seniority[seniority];
  const visibleDilemmas = [
    ...careerDilemmas.filter((item) => item.career === profile.id),
    ...careerDilemmas.filter((item) => item.career !== profile.id),
  ];

  function toggleDilemma(id: string) {
    setRevealedDilemmas((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <MainLayout>
      <article className="guide-page freelancer-page">
        <nav className="guide-crumbs" aria-label="Você está em">
          <ol>
            <li>
              <Link to="/">Início</Link>
            </li>
            <li>
              <Link to="/aulas">Aulas</Link>
            </li>
            <li>Resolução de problemas por carreira</li>
          </ol>
        </nav>

        <header className="freelancer-heading">
          <p className="lesson-number">Prática profissional integrada · 5 etapas · 5 carreiras</p>
          <h1>Como investigar problemas e justificar decisões na prática</h1>
          <p className="guide-summary">
            Código ou consulta SQL é o meio, não o ponto de partida. Explore o que muda entre
            Desenvolvimento, Análise de Dados, Engenharia de Dados, QA e Operações — e o que se
            espera em níveis Júnior, Pleno e Sênior.
          </p>
          <div className="freelancer-chip-group">
            <Link className="lesson-button" to={bookingPath}>
              Praticar na simulação da agenda de salas <PiArrowRight aria-hidden="true" />
            </Link>
            <Link className="lesson-button-quiet" to={developmentPath}>
              Ver laboratório em desenvolvimento
            </Link>
          </div>
        </header>

        <section className="freelancer-lens-bar" aria-labelledby="career-selector-title">
          <h2 id="career-selector-title">Escolha uma carreira e um nível para comparar</h2>
          <div className="freelancer-chip-group" role="group" aria-label="Selecionar carreira">
            {careerProfiles.map((item) => (
              <button
                key={item.id}
                type="button"
                className="freelancer-chip"
                aria-pressed={item.id === profile.id}
                onClick={() => setCareerId(item.id)}
              >
                {item.shortTitle}
              </button>
            ))}
          </div>
          <div className="freelancer-chip-group" role="group" aria-label="Selecionar nível">
            {(Object.keys(seniorityLabels) as SeniorityId[]).map((level) => (
              <button
                key={level}
                type="button"
                className="freelancer-chip"
                aria-pressed={level === seniority}
                onClick={() => setSeniority(level)}
              >
                {seniorityLabels[level].title}
              </button>
            ))}
          </div>

          <div className="freelancer-panel">
            <h3>{profile.title}</h3>
            <p className="guide-text">{profile.summary}</p>
            <p className="guide-text">
              <strong>Responsabilidade central:</strong> {profile.primaryResponsibility}
            </p>
            <p className="guide-text">
              <strong>Armadilha mais comum:</strong> {profile.commonTrap}
            </p>
          </div>

          <div className="freelancer-panel">
            <h3>
              Responsabilidade simulada · {profile.shortTitle} ({levelInfo.title})
            </h3>
            <p className="guide-text">{levelInfo.summary}</p>
            <ul className="guide-list">
              <li>
                <strong>Autonomia:</strong> {expected.autonomy}
              </li>
              <li>
                <strong>Restrições:</strong> {expected.constraints}
              </li>
              <li>
                <strong>Abrangência:</strong> {expected.scope}
              </li>
              <li>
                <strong>Entregáveis e evidência:</strong> {expected.deliverables}
              </li>
            </ul>
            <p className="guide-text">{seniorityReferenceNote}</p>
          </div>
        </section>

        <section className="freelancer-stack" aria-labelledby="stages-map-title">
          <h2 id="stages-map-title">As 5 etapas na ótica de {profile.shortTitle}</h2>
          <ol className="freelancer-questions">
            {problemSolvingStages.map((stage) => (
              <li key={stage.id} className="freelancer-panel">
                <h3>
                  {stage.order}. {stage.title}
                </h3>
                <p className="guide-text">
                  <strong>Pergunta-guia:</strong> {stage.question}
                </p>
                <p className="guide-text">
                  <strong>Na prática de {profile.shortTitle}:</strong>{' '}
                  {profile.stageActions[stage.id]}
                </p>
                <p className="guide-text">
                  <strong>Evidência esperada:</strong> {stage.deliverable}
                </p>
                <p className="guide-text">
                  <strong>Evite:</strong> {stage.commonPitfall}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="freelancer-panel" aria-labelledby="rubric-career-title">
          <h2 id="rubric-career-title">Rubrica de evidências em {profile.shortTitle}</h2>
          <ul className="guide-list">
            {profile.evidenceRubric.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h3>Aulas conectadas no Trilha Mod</h3>
          <ul className="guide-list freelancer-references">
            {profile.lessons.map((lesson) => (
              <li key={lesson.to}>
                <Link to={lesson.to}>{lesson.label}</Link>
              </li>
            ))}
            <li>
              <Link to={bookingPath}>Simulação contínua: Agenda de salas</Link>
            </li>
          </ul>
        </section>

        <section className="freelancer-stack" aria-labelledby="dilemmas-title">
          <h2 id="dilemmas-title">Dilemas de investigação (cenários fictícios para estudo)</h2>
          <ul className="freelancer-questions">
            {visibleDilemmas.map((dilemma) => {
              const open = Boolean(revealedDilemmas[dilemma.id]);
              return (
                <li key={dilemma.id} className="freelancer-panel">
                  <span className="freelancer-badge">
                    Cenário fictício ·{' '}
                    {careerProfiles.find(({ id }) => id === dilemma.career)?.shortTitle}
                  </span>
                  <h3>{dilemma.title}</h3>
                  <p className="guide-text">{dilemma.scenario}</p>
                  <p className="guide-text">
                    <strong>Sua pergunta de diagnóstico:</strong> {dilemma.prompt}
                  </p>
                  <div>
                    <button
                      type="button"
                      className="lesson-button-quiet"
                      aria-expanded={open}
                      onClick={() => toggleDilemma(dilemma.id)}
                    >
                      {open ? 'Ocultar critério de resposta' : 'Ver critério de resposta'}
                    </button>
                  </div>
                  {open && <p className="guide-text">{dilemma.guidance}</p>}
                </li>
              );
            })}
          </ul>
        </section>
      </article>
    </MainLayout>
  );
}
