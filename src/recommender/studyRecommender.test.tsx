import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { LessonView } from '../components/Lesson/LessonView';
import { findLesson, lessonPlace } from '../lessons';
import { lessonStoreKey } from '../lessons/progress';
import DevelopmentPage from '../pages/DevelopmentPage';
import LessonCoursePage from '../pages/LessonCoursePage';
import LessonsPage from '../pages/LessonsPage';
import PersonalizedPage from '../pages/PersonalizedPage';
import StudyRecommenderPage from '../pages/StudyRecommenderPage';
import { lessonPlanStorageKey } from './savedLessonPlan';
import { recommendStudyPlan } from './studyRecommender';
import { webTopicRules } from './webRules';

describe('recommendStudyPlan', () => {
  it('usa o contexto de Rust para recomendar Tokio na sequência principal', () => {
    const result = recommendStudyPlan('async/await em Rust com Tokio e cancelamento');
    expect(result.sequence.map(({ lesson }) => lesson.id)).toEqual(['rust-tokio-e-cancelamento']);
    expect(result.sequence[0].url).toBe(
      '/aula/rust-tokio-e-cancelamento?trilha=rust#prazo-observavel',
    );
    expect(result.unmatched).toEqual([]);
  });

  it('reconhece as duas linguagens quando o enunciado pede as duas explicitamente', () => {
    const result = recommendStudyPlan('async/await em JavaScript e async/await em Rust');
    expect(result.sequence.map(({ lesson }) => lesson.id)).toEqual(
      expect.arrayContaining(['js-assincrono-e-apis', 'rust-tokio-e-cancelamento']),
    );
    expect(result.unmatched).toEqual([]);
  });

  it('valida que todas as aulas e seções referenciadas nas regras Web existem no catálogo', async () => {
    for (const rule of webTopicRules) {
      const lesson = findLesson(rule.lessonId);
      expect(lesson, `Aula ausente: ${rule.lessonId}`).toBeDefined();
      if (!lesson) throw new Error(`Aula ausente: ${rule.lessonId}`);
      const loaded = await lesson.load();
      const byId = new Map(loaded.content.sections.map((section) => [section.id, section.title]));

      if (rule.section) {
        expect(
          byId.get(rule.section.id),
          `Seção ${rule.section.id} inválida em ${rule.lessonId}`,
        ).toBe(rule.section.title);
      }
      if (rule.sectionByPhrase) {
        for (const target of Object.values(rule.sectionByPhrase)) {
          expect(byId.get(target.id), `Seção ${target.id} inválida em ${rule.lessonId}`).toBe(
            target.title,
          );
        }
      }
    }
  });

  it('cobre API Node, Tailwind e GitHub agrupando repetições e mantendo React como sugestão de apoio', () => {
    const result = recommendStudyPlan(
      'Enviar link do GitHub da API Node com o GitHub do frontend utilizando Tailwind.',
    );

    expect(result.isEmpty).toBe(false);
    expect(result.unmatched).toHaveLength(0);

    const sequenceIds = result.sequence.map((item) => item.lesson.id);
    expect(sequenceIds).toContain('git-do-zero');
    expect(sequenceIds).toContain('node-e-express');
    expect(sequenceIds).toContain('tailwind-na-pratica');
    expect(sequenceIds.filter((id) => id === 'git-do-zero')).toHaveLength(1);

    const gitCard = result.sequence.find((item) => item.lesson.id === 'git-do-zero');
    expect(gitCard?.sectionId).toBe('github-e-pull-request');
    expect(gitCard?.sectionTitle).toBe('GitHub e o pull request');
    expect(gitCard?.url).toBe('/aula/git-do-zero?trilha=frontend#github-e-pull-request');
    expect(gitCard?.matchedSnippets.length).toBeGreaterThanOrEqual(1);

    // React must NOT become mandatory when only Node + Tailwind + frontend are requested.
    expect(result.sequence.some((item) => item.lesson.id.startsWith('react-'))).toBe(false);
    const reactSupport = result.supportSuggestions.find(
      (item) => item.lesson.id === 'react-jsx-componentes-e-props',
    );
    expect(reactSupport?.kind).toBe('support');

    for (const item of [...result.sequence, ...result.supportSuggestions]) {
      expect(findLesson(item.lesson.id)).toBeDefined();
      expect(item.url).toMatch(/^\/aula\/[a-z0-9-]+/);
      expect(item.practiceAction.length).toBeGreaterThan(10);
    }
  });

  it('indica aulas e seções para HTTP e CORS e sinaliza trecho sem aula encontrada', () => {
    const result = recommendStudyPlan(
      'Preciso estudar métodos HTTP, erro de CORS e transformada de Fourier.',
    );

    const sequenceIds = result.sequence.map((item) => item.lesson.id);
    expect(sequenceIds).toContain('como-a-web-funciona');
    expect(sequenceIds).toContain('api-rest-e-contratos');
    expect(sequenceIds).toContain('integracao-front-e-api');

    expect(sequenceIds.indexOf('como-a-web-funciona')).toBeLessThan(
      sequenceIds.indexOf('api-rest-e-contratos'),
    );
    expect(sequenceIds.indexOf('api-rest-e-contratos')).toBeLessThan(
      sequenceIds.indexOf('integracao-front-e-api'),
    );

    const httpCard = result.sequence.find((item) => item.lesson.id === 'api-rest-e-contratos');
    expect(httpCard?.sectionId).toBe('recursos-e-metodos');
    expect(httpCard?.sectionTitle).toBe('Coisas e ações: recursos e métodos');
    expect(httpCard?.url).toBe('/aula/api-rest-e-contratos?trilha=backend#recursos-e-metodos');

    const corsCard = result.sequence.find((item) => item.lesson.id === 'integracao-front-e-api');
    expect(corsCard?.sectionId).toBe('cors');
    expect(corsCard?.sectionTitle).toBe('CORS: a portaria do navegador');
    expect(corsCard?.url).toBe('/aula/integracao-front-e-api?trilha=fullstack#cors');

    expect(result.unmatched).toEqual([
      {
        snippet: 'transformada de Fourier',
        message: 'Não encontrei uma aula para este trecho',
      },
    ]);

    const shortLead = recommendStudyPlan(
      'Estudar métodos HTTP, erro de CORS e transformada de Fourier.',
    );
    expect(shortLead.unmatched).toEqual([
      {
        snippet: 'transformada de Fourier',
        message: 'Não encontrei uma aula para este trecho',
      },
    ]);
  });

  it('compara sem depender de maiúsculas, acentos ou formato em lista', () => {
    const prose = recommendStudyPlan('FETCH e TAILWIND CSS com METODOS HTTP');
    const list = recommendStudyPlan(
      '- buscar dados da api\n- Tailwind\n- api rest\n- REQUISICOES NO REACT',
    );

    expect(prose.sequence.map((item) => item.lesson.id)).toEqual(
      expect.arrayContaining([
        'js-assincrono-e-apis',
        'tailwind-na-pratica',
        'api-rest-e-contratos',
      ]),
    );
    expect(list.sequence.map((item) => item.lesson.id)).toEqual(
      expect.arrayContaining([
        'js-assincrono-e-apis',
        'tailwind-na-pratica',
        'api-rest-e-contratos',
        'react-rotas-e-requisicoes',
      ]),
    );
  });

  it('trata entrada vazia e sinaliza correspondência fraca', () => {
    expect(recommendStudyPlan('   ').isEmpty).toBe(true);

    const weak = recommendStudyPlan('segurança');
    expect(weak.weakMatches).toHaveLength(1);
    expect(weak.weakMatches[0].snippet).toBe('segurança');
    expect(weak.weakMatches[0].candidates.length).toBeGreaterThan(0);
  });
});

describe('páginas de Aulas, Recomendador e abertura na seção certa', () => {
  it('mostra os materiais pessoais em Personalizado, separados do catálogo geral', async () => {
    render(
      <MemoryRouter initialEntries={['/aulas']}>
        <Routes>
          <Route path="/aulas" element={<LessonsPage />} />
          <Route path="/personalizado" element={<PersonalizedPage />} />
          <Route path="/aulas/:trilha" element={<LessonCoursePage />} />
        </Routes>
      </MemoryRouter>,
    );
    const catalog = within(screen.getByRole('main'));
    expect(catalog.queryByRole('link', { name: 'Abrir percurso curto' })).toBeNull();
    expect(catalog.queryByRole('link', { name: /Engenharia de Software 26.2/ })).toBeNull();
    fireEvent.change(catalog.getByRole('searchbox'), { target: { value: 'Tailwind na prática' } });
    expect(catalog.queryByRole('link', { name: /Tailwind na prática/ })).toBeNull();

    const navigation = screen.getByRole('navigation', { name: 'navegação principal' });
    fireEvent.click(within(navigation).getByRole('link', { name: 'Personalizado' }));
    await screen.findByRole('heading', { name: 'Personalizado' });
    expect(screen.getByRole('link', { name: 'Abrir Percurso Web' })).toHaveAttribute(
      'href',
      '/percurso/api-react-tailwind',
    );
    expect(within(navigation).queryByRole('link', { name: 'Percurso Web' })).toBeNull();
    expect(screen.getByRole('link', { name: 'Abrir aula' })).toHaveAttribute(
      'href',
      '/aula/tailwind-na-pratica',
    );
    const semester = screen.getByRole('region', { name: 'Engenharia de Software 26.2' });
    expect(
      within(semester).getByRole('heading', { name: 'Desenvolvimento de Softwares para Web' }),
    ).toBeVisible();
    expect(within(semester).getAllByRole('link', { name: /^Abrir trilha de / })).toHaveLength(32);
    fireEvent.click(within(semester).getByRole('link', { name: /Abrir trilha de Mensageria/ }));
    await screen.findByRole('heading', { level: 1, name: /Mensageria assíncrona/ });
    expect(screen.getByRole('link', { name: 'Começar aula' })).toHaveAttribute(
      'href',
      '/aula/web-mensageria-rabbitmq-e-eventos?trilha=es-26-2-web-mensageria-rabbitmq-e-eventos',
    );
  });

  it('redireciona o endereço anterior do semestre para as trilhas individuais', async () => {
    render(
      <MemoryRouter initialEntries={['/aulas/es-26-2']}>
        <Routes>
          <Route path="/aulas/:trilha" element={<LessonCoursePage />} />
          <Route path="/personalizado" element={<PersonalizedPage />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(
      await screen.findByRole('region', { name: 'Engenharia de Software 26.2' }),
    ).toBeVisible();
  });

  it('oferece o atalho do trabalho com cliente em Aulas e agrupa as práticas em Em desenvolvimento', async () => {
    render(
      <MemoryRouter initialEntries={['/aulas']}>
        <Routes>
          <Route path="/aulas" element={<LessonsPage />} />
          <Route path="/em-desenvolvimento" element={<DevelopmentPage />} />
          <Route path="/aulas/o-que-estudar" element={<StudyRecommenderPage />} />
        </Routes>
      </MemoryRouter>,
    );

    const main = screen.getByRole('main');
    expect(within(main).queryByRole('link', { name: /abrir recomendador/i })).toBeNull();
    expect(
      within(main).getByRole('link', { name: 'Simulação de trabalho com cliente' }),
    ).toHaveAttribute('href', '/aulas/freelancer/reservas');

    const navigation = screen.getByRole('navigation', { name: 'navegação principal' });
    fireEvent.click(within(navigation).getByRole('link', { name: 'Em desenvolvimento' }));
    await screen.findByRole('heading', { name: 'Em desenvolvimento' });
    expect(
      screen.getByRole('heading', { name: 'Simulação de trabalho com cliente' }),
    ).toBeVisible();
    expect(screen.getByRole('link', { name: 'Abrir simulação' })).toHaveAttribute(
      'href',
      '/aulas/freelancer/reservas',
    );
    expect(screen.getByRole('link', { name: 'Abrir prática piloto' })).toHaveAttribute(
      'href',
      '/aula/onde-o-dado-mora/reservas',
    );
    fireEvent.click(screen.getByRole('link', { name: 'Abrir recomendador' }));
    await screen.findByRole('heading', { name: 'O que preciso estudar?' });
  });

  it('exibe validação de entrada vazia, foco por teclado e links diretos para seções do catálogo', () => {
    render(
      <MemoryRouter initialEntries={['/aulas/o-que-estudar']}>
        <Routes>
          <Route path="/aulas/o-que-estudar" element={<StudyRecommenderPage />} />
        </Routes>
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole('button', { name: /Montar sequência de aulas/i }));
    expect(screen.getByRole('alert').textContent).toMatch(/Cole um enunciado/i);

    const textarea = screen.getByLabelText(/Cole aqui o enunciado/i);
    expect(document.activeElement).toBe(textarea);

    fireEvent.change(textarea, {
      target: { value: 'Preciso estudar métodos HTTP, erro de CORS e transformada de Fourier.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Montar sequência de aulas/i }));

    expect(screen.getByText('API REST e contratos')).toBeTruthy();
    expect(screen.getByText('Integração entre front e API')).toBeTruthy();
    expect(screen.getByText('CORS: a portaria do navegador')).toBeTruthy();
    expect(screen.getByText('Não encontrei uma aula para este trecho')).toBeTruthy();
    expect(screen.getByText('transformada de Fourier')).toBeTruthy();

    const corsLink = screen.getByRole('link', {
      name: /Abrir aula: Integração entre front e API/i,
    });
    expect(corsLink.getAttribute('href')).toBe(
      '/aula/integracao-front-e-api?trilha=fullstack#cors',
    );

    fireEvent.click(screen.getByRole('button', { name: /Ajustar termos/i }));
    expect(document.activeElement).toBe(textarea);
  });

  it('abre a seção indicada pela URL sem alterar o progresso salvo do usuário', async () => {
    localStorage.clear();
    const lesson = findLesson('integracao-front-e-api');
    if (!lesson) throw new Error('Aula integracao-front-e-api ausente');
    const place = lessonPlace(lesson.id, 'fullstack');
    if (!place) throw new Error('Local da aula integracao-front-e-api ausente');

    render(
      <MemoryRouter initialEntries={['/aula/integracao-front-e-api?trilha=fullstack#cors']}>
        <LessonView lesson={lesson} place={place} />
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole('heading', { name: /CORS: a portaria do navegador/i }),
    ).toBeInTheDocument();
    expect(localStorage.getItem(lessonStoreKey)).toBeNull();
  });

  it('salva só os passos selecionados, mantém React opcional e retoma a seção depois de recarregar', () => {
    localStorage.clear();
    function Address() {
      const location = useLocation();
      return (
        <output aria-label="Endereço atual">
          {location.pathname}
          {location.search}
          {location.hash}
        </output>
      );
    }
    const route = () => (
      <MemoryRouter initialEntries={['/aulas/o-que-estudar']}>
        <Address />
        <Routes>
          <Route path="/aulas/o-que-estudar" element={<StudyRecommenderPage />} />
          <Route path="/aula/:lesson" element={<p>Aula de teste</p>} />
        </Routes>
      </MemoryRouter>
    );
    const page = render(route());
    const prompt =
      'Enviar link do GitHub da API Node com o GitHub do frontend utilizando Tailwind.';
    fireEvent.change(screen.getByLabelText(/Cole aqui o enunciado/i), {
      target: { value: prompt },
    });
    fireEvent.click(screen.getByRole('button', { name: /Montar sequência de aulas/i }));
    expect(screen.getByLabelText('Endereço atual')).toHaveTextContent(/^\/aulas\/o-que-estudar$/);
    fireEvent.click(screen.getByRole('button', { name: 'Montar meu plano' }));
    const review = screen.getByRole('region', { name: 'Revise seu plano' });
    const react = within(review).getByRole('checkbox', {
      name: /JSX, componentes e props.*opcional/i,
    });
    expect(react).not.toBeChecked();
    fireEvent.click(react);
    fireEvent.click(within(review).getByRole('checkbox', { name: 'Git do zero' }));
    fireEvent.click(screen.getByRole('button', { name: 'Salvar plano' }));
    const stored = localStorage.getItem(lessonPlanStorageKey);
    expect(stored).toContain('react-jsx-componentes-e-props');
    expect(stored).not.toContain('git-do-zero');
    expect(stored).not.toContain(prompt);
    expect(screen.getByRole('heading', { name: 'Checklist dos dois repositórios' })).toBeVisible();
    const tailwind = screen.getByRole('link', { name: 'Estudar Tailwind na prática' });
    const target = tailwind.getAttribute('href');
    expect(target).toMatch(/\/aula\/tailwind-na-pratica\?trilha=.+#.+/);
    fireEvent.click(tailwind);
    expect(screen.getByLabelText('Endereço atual').textContent).toBe(target);
    page.unmount();

    render(route());
    expect(screen.getByRole('link', { name: 'Retomar plano' })).toHaveAttribute('href', target);
    expect(localStorage.getItem(lessonStoreKey)).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Remover plano' }));
    expect(localStorage.getItem(lessonPlanStorageKey)).toBeNull();
    expect(screen.getByText('Plano de aulas removido deste navegador.')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Desfazer remoção' }));
    expect(screen.getByRole('link', { name: 'Retomar plano' })).toHaveAttribute('href', target);
    expect(localStorage.getItem(lessonPlanStorageKey)).toContain('tailwind-na-pratica');
  });

  it('filtra aulas na busca instantânea da página de Aulas e limpa o filtro', () => {
    render(
      <MemoryRouter initialEntries={['/aulas']}>
        <LessonsPage />
      </MemoryRouter>,
    );

    const search = screen.getByRole('searchbox', { name: 'Buscar aula' });
    fireEvent.change(search, { target: { value: 'CORS' } });
    expect(screen.getByRole('heading', { name: 'Aulas encontradas' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Integração entre front e API/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Limpar busca' }));
    expect(screen.getByRole('heading', { name: 'Escolha um curso' })).toBeInTheDocument();
  });
});
