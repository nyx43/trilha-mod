import { useEffect, useState, type ComponentProps, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { progressSummary } from '../../learning/progress';
import { LearningStage } from '../../learning/types';
import { GroupContent } from './GroupContent';

type Props = Omit<ComponentProps<typeof GroupContent>, 'group' | 'onDepth'> & {
  upcoming?: string;
  linkedGroup?: string;
  linkedNode?: string;
  notice?: ReactNode;
};

export function MinimalRoadmap({
  catalog,
  prefs,
  upcoming,
  linkedGroup,
  linkedNode,
  notice,
  onNode,
  onResource,
}: Props) {
  const [selectedGroup, setOpenGroup] = useState<string | null>();
  const openGroup = selectedGroup === undefined ? linkedGroup || upcoming : selectedGroup;
  const { done, total } = progressSummary(catalog, prefs);
  const completed = new Set(prefs.completedNodeIds);
  const essential = catalog.stages.filter((stage) => !stage.optional);
  const optional = catalog.stages.filter((stage) => stage.optional);

  useEffect(() => {
    if (!linkedGroup) return;
    setOpenGroup(linkedGroup);
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(
        linkedNode ? `node-title-${linkedNode}` : `assunto-${linkedGroup}`,
      );
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, [linkedGroup, linkedNode]);

  function renderStages(stages: LearningStage[]) {
    return (
      <ol className="minimal-stages">
        {stages.map((stage, index) => {
          const finished = stage.groupIds.every((id) =>
            catalog.groups[id].requiredIds.every((nodeId) => completed.has(nodeId)),
          );
          return (
            <li key={stage.id} className="minimal-stage" data-done={finished || undefined}>
              <span className="minimal-stage-marker" aria-hidden="true">
                {finished ? '✓' : String(index + 1).padStart(2, '0')}
              </span>
              <div className="minimal-stage-content">
                <h3>{stage.title}</h3>
                {finished && <span className="sr-only">Etapa concluída</span>}
                <ul>
                  {stage.groupIds.map((id) => {
                    const group = catalog.groups[id];
                    const count = group.requiredIds.filter((nodeId) =>
                      completed.has(nodeId),
                    ).length;
                    const isOpen = openGroup === id;
                    return (
                      <li
                        key={id}
                        className="minimal-topic"
                        data-current={id === upcoming || undefined}
                      >
                        <button
                          id={`assunto-${id}`}
                          type="button"
                          className="minimal-topic-toggle"
                          aria-expanded={isOpen}
                          aria-controls={`conteudo-${id}`}
                          onClick={() => setOpenGroup(isOpen ? null : id)}
                        >
                          <span className="minimal-topic-title">{group.title}</span>
                          <span className="minimal-topic-count">
                            {count}/{group.requiredIds.length}
                            <span className="sr-only"> passos concluídos</span>
                          </span>
                        </button>
                        <div id={`conteudo-${id}`} hidden={!isOpen}>
                          {isOpen && (
                            <GroupContent
                              catalog={catalog}
                              group={group}
                              prefs={prefs}
                              onNode={onNode}
                              onResource={onResource}
                              animated={false}
                              minimal
                              linkedNode={id === linkedGroup ? linkedNode : undefined}
                            />
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    );
  }

  return (
    <div className="minimal-roadmap">
      <header className="minimal-hero">
        <Link className="minimal-back" to="/#trilhas">
          Todas as trilhas
        </Link>
        <h1>{catalog.title}</h1>
        <p className="minimal-audience">{catalog.audience}</p>
        <p className="minimal-outcome">
          <strong>Ao final</strong> · {catalog.outcome}
        </p>
        <div className="minimal-progress">
          <div>
            <progress value={done} max={total || 1} aria-label="Progresso no caminho essencial" />
            <p>
              <strong>{done}</strong> de {total} passos concluídos
            </p>
          </div>
          {upcoming && (
            <button
              type="button"
              className="minimal-continue"
              onClick={() => {
                setOpenGroup(upcoming);
                requestAnimationFrame(() => {
                  const topic = document.getElementById(`assunto-${upcoming}`);
                  topic?.focus({ preventScroll: true });
                  topic?.scrollIntoView({ block: 'start' });
                });
              }}
            >
              {done === 0 ? 'Começar em' : 'Continuar em'} {catalog.groups[upcoming].title}
            </button>
          )}
        </div>
        {catalog.prerequisite && (
          <Link className="minimal-context-link" to={catalog.prerequisite.path}>
            {catalog.prerequisite.label}
          </Link>
        )}
        {notice}
      </header>
      <section aria-labelledby="caminho-essencial">
        <div className="minimal-path-head">
          <h2 id="caminho-essencial">Caminho essencial</h2>
          <span>
            {essential.length} etapas ·{' '}
            {essential.reduce((n, stage) => n + stage.groupIds.length, 0)} assuntos
          </span>
        </div>
        {renderStages(essential)}
      </section>
      {optional.length > 0 && (
        <section className="minimal-optional" aria-labelledby="caminho-opcional">
          <h2 id="caminho-opcional">Aprofundamento opcional</h2>
          <p>Estes passos ficam fora do progresso essencial.</p>
          {renderStages(optional)}
        </section>
      )}
      <footer className="minimal-roadmap-footer">
        <a href={`/read/${catalog.id}/`}>Ler a trilha completa</a>
        {catalog.id === 'rust' && <Link to="#missoes">Missões práticas</Link>}
      </footer>
    </div>
  );
}
