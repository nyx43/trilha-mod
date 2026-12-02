import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { readLessons, reviewStoreKey } from '../lessons/progress';
import { studyInterfaceKey } from '../learning/useStudyInterface';
import PercursoPage from '../pages/PercursoPage';
import { apiReactTailwindPercurso, webExamPriorities } from './apiReactTailwind';
import { percursoStoreKey } from './progress';
import { webExamPractice } from './webExamPractice';

function renderPercurso(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/percurso/:id" element={<PercursoPage />} />
        <Route path="/percurso/:id/:etapa" element={<PercursoPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('Percurso Web para a prova', () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem(studyInterfaceKey, 'classic');
  });

  it('troca a interface pelo cabeçalho e conserva a preferência entre etapas', async () => {
    const { container } = renderPercurso('/percurso/api-react-tailwind/node-e-express');
    const article = () => container.querySelector('article.lesson-page');
    await screen.findByRole('heading', { name: 'JavaScript fora do navegador' });
    expect(article()).toHaveAttribute('data-study-interface', 'classic');
    expect(screen.queryByRole('heading', { name: 'A anatomia de um servidor Express' })).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Usar interface minimalista' }));
    expect(container.querySelector('.site-shell')).toHaveAttribute('data-interface', 'minimal');
    expect(article()).toHaveAttribute('data-study-interface', 'minimal');
    expect(screen.queryByRole('heading', { name: 'A anatomia de um servidor Express' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Mostrar todas as seções' }));
    expect(
      screen.getByRole('heading', { name: 'A anatomia de um servidor Express' }),
    ).toBeVisible();
    expect(localStorage.getItem(studyInterfaceKey)).toBe('minimal');

    fireEvent.click(
      within(screen.getByRole('navigation', { name: 'Etapa anterior e próxima' })).getByRole(
        'link',
        { name: /Próxima etapa.*Monolito e microsserviços/i },
      ),
    );
    await screen.findByRole('heading', { level: 1, name: 'Monolito e microsserviços' });
    expect(article()).toHaveAttribute('data-study-interface', 'minimal');
    fireEvent.click(screen.getByRole('button', { name: 'Usar interface clássica' }));
    expect(article()).toHaveAttribute('data-study-interface', 'classic');
    expect(localStorage.getItem(studyInterfaceKey)).toBe('classic');
  });

  it('referencia somente seções e cartões existentes nas aulas originais e na aula nova', async () => {
    for (const stage of apiReactTailwindPercurso.stages) {
      if (stage.kind !== 'lesson') continue;
      expect(webExamPractice[stage.slug]?.steps.length).toBeGreaterThanOrEqual(3);
      const { content } = await stage.load();
      const availableSections = new Set(content.sections.map((section) => section.id));
      for (const id of stage.sectionIds) {
        expect(availableSections.has(id)).toBe(true);
      }
      if (stage.cardIds) {
        const availableCards = new Set(content.cards.map((card) => card.id));
        for (const id of stage.cardIds) {
          expect(availableCards.has(id)).toBe(true);
        }
      }
    }
  });

  it('apresenta as etapas em ordem de estudo, com fundamentos no ponto de entrada', () => {
    renderPercurso('/percurso/api-react-tailwind');
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Percurso Web: da primeira requisição à prova',
      }),
    ).toBeVisible();
    expect(screen.getByRole('link', { name: /Começar: Fundamentos da Web/ })).toHaveAttribute(
      'href',
      '/percurso/api-react-tailwind/fundamentos-web',
    );
    const list = screen
      .getByRole('heading', { name: 'Etapas do percurso' })
      .closest('section') as HTMLElement;
    expect(
      within(list)
        .getAllByRole('link')
        .map((link) => link.getAttribute('href')?.split('/').pop()),
    ).toEqual([
      'fundamentos-web',
      'http-e-api-rest',
      'node-e-express',
      'arquitetura-web',
      'mensageria-rabbitmq',
      'react-componentes',
      'react-estado',
      'requisicoes-react',
      'integracao-front-api',
      'diagnostico-web',
      'laboratorio-react-django',
      'tailwind-na-pratica',
      'missao-final',
    ]);
  });

  it('abre os atalhos de revisão nas próprias etapas, com seções que fazem parte do recorte', () => {
    renderPercurso('/percurso/api-react-tailwind');
    const revisao = within(screen.getByRole('navigation', { name: 'Revisão para a prova' }));
    const priorities = within(
      revisao.getByRole('list', { name: 'Ordem de prioridade pelo Kahoot' }),
    );
    const stageLinks = priorities.getAllByRole('link', { name: /^Etapa/ });
    expect(stageLinks.map((link) => link.textContent?.split(' · ')[0])).toEqual([
      'Etapa 5',
      'Etapa 11',
      'Etapa 3',
      'Etapa 4',
      'Etapa 2',
    ]);
    expect(webExamPriorities.reduce((total, { kahootItems }) => total + kahootItems, 0)).toBe(79);
    expect(revisao.getByRole('list', { name: 'Complemente com os slides' })).toBeVisible();
    for (const { stageSlug, sections } of webExamPriorities) {
      const stage = apiReactTailwindPercurso.stages.find(({ slug }) => slug === stageSlug);
      for (const { label, sectionId } of sections) {
        expect(stage?.kind === 'lesson' && stage.sectionIds.includes(sectionId)).toBe(true);
        expect(revisao.getByRole('link', { name: label })).toHaveAttribute(
          'href',
          `/percurso/api-react-tailwind/${stageSlug}#${sectionId}`,
        );
      }
    }
  });

  it('mostra exemplo e exercício de fundamentos com resolução fechada até a tentativa', async () => {
    localStorage.setItem(studyInterfaceKey, 'minimal');
    renderPercurso('/percurso/api-react-tailwind/fundamentos-web');
    await screen.findByRole('heading', { name: 'Quem pede e quem responde', level: 2 });
    expect(screen.queryByRole('heading', { name: 'O endereço: a URL' })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Continuar: O endereço/ }));
    expect(screen.getByRole('heading', { name: 'O endereço: a URL' })).toBeVisible();
    fireEvent.click(screen.getByRole('button', { name: 'Mostrar todas as seções' }));
    const resolution = screen
      .getByText('Conferir a resolução')
      .closest('details') as HTMLDetailsElement;
    expect(screen.getByRole('heading', { name: 'Exercício da etapa' })).toBeVisible();
    expect(resolution.open).toBe(false);
    fireEvent.click(within(resolution).getByText('Conferir a resolução'));
    expect(resolution.open).toBe(true);
  });

  it('mantém arquitetura e laboratório independentes apesar da aula de origem compartilhada', async () => {
    const architecture = renderPercurso('/percurso/api-react-tailwind/arquitetura-web#fechamento');
    fireEvent.click(await screen.findByRole('button', { name: 'Concluir etapa' }));
    expect(readLessons().lessons['web-django-arquitetura-e-depuracao']?.done).toBeUndefined();
    architecture.unmount();

    renderPercurso('/percurso/api-react-tailwind/laboratorio-react-django');
    await screen.findByRole('heading', { name: /Django MVT \+ React/, level: 2 });
    expect(screen.getByText('0% da etapa')).toBeVisible();
    expect(screen.queryByText('Etapa concluída')).not.toBeInTheDocument();
  });

  it('distingue PATCH de PUT quando somente um campo do recurso muda', async () => {
    renderPercurso('/percurso/api-react-tailwind/http-e-api-rest');
    const exercise = await screen.findByRole('region', {
      name: 'Complete o método de cada rota da API de despesas.',
    });
    const fields = within(exercise).getAllByRole('textbox');
    const submit = within(exercise).getByRole('button', { name: 'Verificar' });
    ['GET', 'POST', 'PUT', 'DELETE'].forEach((value, index) =>
      fireEvent.change(fields[index], { target: { value } }),
    );
    fireEvent.click(submit);
    expect(fields[2]).toHaveAttribute('data-state', 'wrong');
    fireEvent.change(fields[2], { target: { value: 'PATCH' } });
    fireEvent.click(submit);
    expect(fields[2]).toHaveAttribute('data-state', 'right');
  });

  async function entrarNaBuscaReact() {
    await screen.findByRole('heading', { name: /Antes da busca/ });
    fireEvent.click(
      screen.getByRole('button', { name: /Continuar: Buscar dados quando a tela abre/ }),
    );
    await screen.findByRole('heading', { name: /Buscar dados quando a tela abre/ });
  }

  it('carrega somente as seções de requisições no React e registra conclusão da etapa', async () => {
    renderPercurso('/percurso/api-react-tailwind/requisicoes-react');
    await screen.findByRole('heading', { name: /Antes da busca/ });
    const preparo = within(screen.getByRole('navigation', { name: 'Antes de praticar React' }));
    expect(preparo.getByRole('link', { name: 'Promises no JavaScript' })).toHaveAttribute(
      'href',
      '/aula/js-assincrono-e-apis?trilha=frontend#promises',
    );
    expect(preparo.getByRole('link', { name: 'Limpeza de um efeito' })).toHaveAttribute(
      'href',
      '/aula/react-effects-e-refs?trilha=react#limpeza',
    );
    expect(screen.queryByRole('heading', { name: /Buscar dados quando a tela abre/ })).toBeNull();
    expect(
      screen.queryByRole('heading', { name: /Rotas com React Router/ }),
    ).not.toBeInTheDocument();

    const toc = screen.getByRole('navigation', { name: 'Nesta etapa' });
    fireEvent.click(within(toc).getByText('Fechamento'));
    expect(screen.queryByRole('heading', { name: 'Fechamento' })).not.toBeInTheDocument();
    expect(screen.getByText('0% da etapa')).toBeInTheDocument();

    await entrarNaBuscaReact();
    fireEvent.click(screen.getByRole('button', { name: /Continuar: Respostas fora de ordem/ }));
    expect(screen.getByRole('heading', { name: /Respostas fora de ordem/ })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /Buscar dados quando a tela abre/ })).toBeNull();
    expect(screen.getByText('40% da etapa')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Mostrar todas as seções' }));
    expect(screen.getByRole('heading', { name: /Respostas fora de ordem/ })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Quando usar uma biblioteca de dados/ }),
    ).toBeInTheDocument();
    fireEvent.click(within(toc).getByRole('link', { name: 'Fechamento' }));
    await waitFor(() => expect(screen.getByRole('heading', { name: 'Fechamento' })).toHaveFocus());
    expect(screen.getByText('40% da etapa')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Concluir etapa' }));
    const storedPercurso = JSON.parse(localStorage.getItem(percursoStoreKey) || '{}');
    expect(storedPercurso.completed['api-react-tailwind']).toContain('requisicoes-react');

    const storedReview = JSON.parse(localStorage.getItem(reviewStoreKey) || '{}');
    expect(Object.keys(storedReview.cards)).toContain(
      'react-rotas-e-requisicoes:quatro-estados-react',
    );
  });

  it('retoma o avanço parcial após recarregar e mantém a conclusão', async () => {
    const oldRecord = { schemaVersion: 1, completed: { 'api-react-tailwind': ['node-e-express'] } };
    localStorage.setItem(percursoStoreKey, JSON.stringify(oldRecord));
    const path = '/percurso/api-react-tailwind/requisicoes-react';
    const firstView = renderPercurso(path);

    await entrarNaBuscaReact();
    fireEvent.click(screen.getByRole('button', { name: /Continuar: Respostas fora de ordem/ }));
    expect(screen.getByText('40% da etapa')).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem(percursoStoreKey) || '{}')).toMatchObject({
      completed: oldRecord.completed,
      reached: { 'api-react-tailwind': { 'requisicoes-react': 2 } },
    });
    firstView.unmount();

    const resumed = renderPercurso(path);
    expect(
      await screen.findByRole('heading', { name: /Respostas fora de ordem/ }),
    ).toBeInTheDocument();
    expect(screen.getByText('40% da etapa')).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole('button', { name: /Continuar: Quando usar uma biblioteca de dados/ }),
    );
    expect(screen.getByText('60% da etapa')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ir para o fechamento' }));
    fireEvent.click(screen.getByRole('button', { name: 'Concluir etapa' }));
    expect(
      JSON.parse(localStorage.getItem(percursoStoreKey) || '{}').completed['api-react-tailwind'],
    ).toEqual(['node-e-express', 'requisicoes-react']);
    resumed.unmount();

    renderPercurso(path);
    await screen.findByRole('heading', { name: 'Fechamento' });
    expect(screen.getByText('Etapa concluída')).toBeInTheDocument();
  });

  it('permite mostrar todas as seções e abrir uma seção diretamente sem salvar avanço', async () => {
    const path = '/percurso/api-react-tailwind/requisicoes-react';
    const firstView = renderPercurso(path);
    await screen.findByRole('heading', { name: /Antes da busca/ });
    fireEvent.click(screen.getByRole('button', { name: 'Mostrar todas as seções' }));
    expect(
      screen.getByRole('heading', { name: /Quando usar uma biblioteca de dados/ }),
    ).toBeInTheDocument();
    expect(screen.getByText('0% da etapa')).toBeInTheDocument();
    expect(localStorage.getItem(percursoStoreKey)).toBeNull();
    firstView.unmount();

    const directView = renderPercurso(`${path}#bibliotecas-de-dados`);
    expect(
      await screen.findByRole('heading', { name: /Quando usar uma biblioteca de dados/ }),
    ).toBeInTheDocument();
    expect(screen.getByText('0% da etapa')).toBeInTheDocument();
    expect(localStorage.getItem(percursoStoreKey)).toBeNull();
    directView.unmount();

    renderPercurso(path);
    await screen.findByRole('heading', { name: /Antes da busca/ });
    expect(
      screen.queryByRole('heading', { name: /Quando usar uma biblioteca de dados/ }),
    ).not.toBeInTheDocument();
    expect(screen.getByText('0% da etapa')).toBeInTheDocument();
  });

  it('guarda o avanço separadamente para cada etapa', async () => {
    const react = renderPercurso('/percurso/api-react-tailwind/requisicoes-react');
    await entrarNaBuscaReact();
    fireEvent.click(screen.getByRole('button', { name: /Continuar: Respostas fora de ordem/ }));
    react.unmount();

    const tailwind = renderPercurso('/percurso/api-react-tailwind/tailwind-na-pratica');
    await screen.findByRole('heading', { name: /Classes utilitárias no lugar de CSS espalhado/ });
    expect(screen.getByText('0% da etapa')).toBeInTheDocument();
    tailwind.unmount();

    renderPercurso('/percurso/api-react-tailwind/requisicoes-react');
    await screen.findByRole('heading', { name: /Respostas fora de ordem/ });
    expect(screen.getByText('40% da etapa')).toBeInTheDocument();
  });

  it('mantém a seção salva por índice antes de inserir a preparação', async () => {
    localStorage.setItem(
      percursoStoreKey,
      JSON.stringify({
        schemaVersion: 1,
        completed: {},
        reached: { 'api-react-tailwind': { 'requisicoes-react': 1 } },
      }),
    );
    renderPercurso('/percurso/api-react-tailwind/requisicoes-react');
    await screen.findByRole('heading', { name: /Respostas fora de ordem/ });
    expect(screen.getByText('40% da etapa')).toBeInTheDocument();
  });

  it('preserva a posição numérica de Node após inserir os assuntos da prova', async () => {
    localStorage.setItem(
      percursoStoreKey,
      JSON.stringify({
        schemaVersion: 1,
        completed: {},
        reached: { 'api-react-tailwind': { 'node-e-express': 2 } },
      }),
    );
    renderPercurso('/percurso/api-react-tailwind/node-e-express');
    expect(
      await screen.findByRole('heading', { name: 'A anatomia de um servidor Express' }),
    ).toBeVisible();
    expect(screen.queryByRole('heading', { name: /comandos do npm/ })).not.toBeInTheDocument();
  });

  it('apresenta a aula Tailwind na prática com pergunta inicial, feedback, cartões e missão', async () => {
    renderPercurso('/percurso/api-react-tailwind/tailwind-na-pratica');
    expect(
      await screen.findByRole('heading', { name: /Classes utilitárias no lugar de CSS espalhado/ }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Pergunta inicial:/)).toBeInTheDocument();

    const quiz = screen.getByText(/é melhor do que colocar/i).closest('section') as HTMLElement;
    fireEvent.click(within(quiz).getByRole('button', { name: /não existe no Tailwind/i }));
    expect(within(quiz).getByRole('status')).toHaveTextContent(/Ainda não/);

    fireEvent.click(screen.getByRole('button', { name: 'Mostrar todas as seções' }));
    await waitFor(() =>
      expect(screen.getByRole('heading', { name: /Fechamento/ })).toBeInTheDocument(),
    );
    expect(screen.getByText(/Cartões de revisão/)).toBeInTheDocument();
    expect(
      screen.getByText(/Monte o Painel de Oficinas real com React \+ Vite \+ Tailwind/),
    ).toBeInTheDocument();
  });

  it('mostra o contrato GET/POST /heroes, critérios e checklist dos dois links na missão final', () => {
    renderPercurso('/percurso/api-react-tailwind/missao-final');
    expect(screen.getByText(/Nome, universo e poder são obrigatórios/)).toBeInTheDocument();
    expect(screen.getByText(/Critérios para saber se você conseguiu/)).toBeInTheDocument();
    expect(screen.getByText(/Checklist dos dois links pedidos pelo professor/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Concluir percurso' }));
    const storedPercurso = JSON.parse(localStorage.getItem(percursoStoreKey) || '{}');
    expect(storedPercurso.completed['api-react-tailwind']).toContain('missao-final');
  });

  it('salva o resultado e a evidência por critério sem concluir o percurso', () => {
    const path = '/percurso/api-react-tailwind/missao-final';
    const view = renderPercurso(path);
    fireEvent.click(screen.getByText('Registrar resultados e evidências'));
    const contract = within(screen.getByRole('group', { name: 'Contrato da API' }));
    const save = screen.getByRole('button', { name: 'Salvar avaliação' });
    fireEvent.change(contract.getByLabelText('Resultado'), { target: { value: 'tested' } });
    fireEvent.click(save);
    expect(screen.getByRole('alert')).toHaveTextContent('Contrato da API');
    fireEvent.change(contract.getByLabelText('Evidência'), {
      target: { value: 'GET retornou 200 e os POST retornaram 201 e 400.' },
    });
    fireEvent.click(save);
    expect(screen.getByText('Avaliação salva neste navegador.')).toBeInTheDocument();
    expect(localStorage.getItem(percursoStoreKey)).toBeNull();

    view.unmount();
    renderPercurso(path);
    fireEvent.click(screen.getByText('Registrar resultados e evidências'));
    const restored = within(screen.getByRole('group', { name: 'Contrato da API' }));
    expect(restored.getByLabelText('Resultado')).toHaveValue('tested');
    expect(restored.getByLabelText('Evidência')).toHaveValue(
      'GET retornou 200 e os POST retornaram 201 e 400.',
    );
  });

  it('oferece diagnóstico opcional sem mudar o progresso salvo', () => {
    const saved = JSON.stringify({
      schemaVersion: 1,
      completed: { 'api-react-tailwind': ['integracao-front-api', 'tailwind-na-pratica'] },
    });
    localStorage.setItem(percursoStoreKey, saved);
    const view = renderPercurso('/percurso/api-react-tailwind');
    expect(screen.getByText('2 de 12 etapas concluídas')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('link', { name: /Prática opcional: diagnóstico/ }));
    expect(screen.getByRole('heading', { name: 'Rota errada (404)' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Cadastro rejeitado (400)' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'API inacessível' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'CORS após o cadastro' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Lista desatualizada após o cadastro' }),
    ).toBeInTheDocument();
    const solutions = screen.getAllByText('Solução — abra depois de tentar');
    expect(solutions).toHaveLength(5);
    expect(solutions.every((summary) => !summary.closest('details')?.open)).toBe(true);
    fireEvent.click(screen.getAllByText('Dica 1')[0]);
    expect(localStorage.getItem(percursoStoreKey)).toBe(saved);
    view.unmount();
  });
});
