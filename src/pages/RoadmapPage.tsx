import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import MainLayout from '../components/layouts/MainLayout';
import LearningWorkspace from '../components/LearningWorkspace';
import { useStudyInterface } from '../learning/useStudyInterface';
import { loadCatalog, roadmapTitles } from '../learning/loaders';
import { RoadmapCatalog } from '../learning/types';
import { useCatalogMetadata } from '../learning/useCatalogMetadata';
import E404Page from './E404Page';
import { useAuth0 } from '@auth0/auth0-react';
import { downloadBlob } from '../learning/downloads';
import { getApiAuthHeader } from '../auth/apiSession';
import { isOfflineApp } from '../runtime/mode';
import { exportLocalNotesMarkdown } from '../offline/localStore';
import { exportTextFile } from '../offline/backup';

export default function RoadmapPage() {
  const { minimal } = useStudyInterface();
  const offline = isOfflineApp();
  const { isAuthenticated, getAccessTokenSilently } = useAuth0();
  const { name } = useParams<{ name: string }>();
  const [state, setState] = useState<{ name?: string; catalog?: RoadmapCatalog; error?: string }>(
    {},
  );
  const [attempt, setAttempt] = useState(0);
  const valid = !!name && Object.prototype.hasOwnProperty.call(roadmapTitles, name);
  const catalog = state.name === name ? state.catalog : undefined;
  useCatalogMetadata(catalog);

  async function exportNotes() {
    if (offline) {
      await exportTextFile('notes.md', exportLocalNotesMarkdown(), 'text/markdown;charset=utf-8');
      return;
    }
    const base = import.meta.env.VITE_API_URL;
    if (!base) throw new Error('API não configurada');
    const authorization = await getApiAuthHeader(isAuthenticated, getAccessTokenSilently);
    if (!authorization) throw new Error('Sessão necessária para exportar anotações');
    const { default: axios } = await import('axios');
    const response = await axios.get<string>(`${base}/note/export`, {
      headers: { Authorization: authorization },
    });
    if (typeof response.data !== 'string') throw new Error('Resposta inesperada');
    downloadBlob('notes.md', new Blob([response.data], { type: 'text/markdown;charset=utf-8' }));
  }

  useEffect(() => {
    let cancelled = false;
    if (valid && name)
      loadCatalog(name)
        .then((catalog) => {
          if (!cancelled) setState({ name, catalog });
        })
        .catch(() => {
          if (!cancelled)
            setState({ name, error: 'Não foi possível carregar esta trilha. Tente novamente.' });
        });
    return () => {
      cancelled = true;
    };
  }, [name, valid, attempt]);

  return (
    <MainLayout>
      {!valid ? (
        <E404Page />
      ) : catalog ? (
        <LearningWorkspace
          key={catalog.id}
          catalog={catalog}
          minimal={minimal}
          onExportNotes={offline || isAuthenticated ? exportNotes : undefined}
        />
      ) : state.name === name && state.error ? (
        <section className="roadmap-loading">
          <p role="alert">{state.error}</p>
          <button
            type="button"
            onClick={() => {
              setState({});
              setAttempt((value) => value + 1);
            }}
          >
            Tentar novamente
          </button>
        </section>
      ) : (
        <section className="roadmap-loading" aria-label="Carregando trilha" aria-busy="true">
          <h1>{name ? roadmapTitles[name] : 'Trilha'}</h1>
          <p role="status">Preparando seu caminho de estudos…</p>
          <div className="roadmap-skeleton" />
          <div className="roadmap-skeleton" />
        </section>
      )}
    </MainLayout>
  );
}
