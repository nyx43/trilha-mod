import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { plain } from '../components/Guide/inline';
import { webExamQuestions, webExamTopics } from '../simuladoWeb/questions';
import { webExamPath } from '../simuladoWeb/route';
import WebExamPage from './WebExamPage';

function renderExam() {
  return render(
    <MemoryRouter initialEntries={[webExamPath]}>
      <WebExamPage />
    </MemoryRouter>,
  );
}

beforeEach(() => localStorage.clear());

it('distribui pelo menos 25 questões completas entre todos os assuntos da prova', () => {
  expect(webExamQuestions.length).toBeGreaterThanOrEqual(25);
  expect(new Set(webExamQuestions.map(({ id }) => id)).size).toBe(webExamQuestions.length);
  expect(new Set(webExamQuestions.map(({ topic }) => topic))).toEqual(
    new Set(Object.keys(webExamTopics)),
  );
  for (const { options, correct, explanation } of webExamQuestions) {
    expect(new Set(options).size).toBe(4);
    expect(options[correct]).toBeTruthy();
    expect(explanation.trim()).toBeTruthy();
  }
});

it('retoma as respostas, permite voltar às pendentes e mostra somente na entrega o gabarito comentado', () => {
  const first = webExamQuestions[0];
  const second = webExamQuestions[1];
  const total = webExamQuestions.length;
  const view = renderExam();

  expect(screen.queryByRole('heading', { name: 'Gabarito comentado' })).not.toBeInTheDocument();
  fireEvent.click(screen.getAllByRole('radio')[first.correct]);
  fireEvent.click(screen.getByRole('button', { name: 'Próxima' }));
  const wrongIndex = (second.correct + 1) % 4;
  fireEvent.click(screen.getAllByRole('radio')[wrongIndex]);
  view.unmount();

  const resumed = renderExam();
  expect(screen.getByRole('heading', { name: plain(second.prompt) })).toBeVisible();
  expect(screen.getAllByRole('radio')[wrongIndex]).toBeChecked();
  expect(screen.getByRole('progressbar')).toHaveAttribute('value', '2');
  fireEvent.click(screen.getByRole('button', { name: 'Entregar simulado' }));
  expect(screen.getByRole('heading', { name: `Faltam ${total - 2} questões` })).toHaveFocus();
  fireEvent.click(screen.getByRole('button', { name: 'Ir à primeira pendente' }));
  expect(screen.getByRole('heading', { name: plain(webExamQuestions[2].prompt) })).toHaveFocus();

  fireEvent.click(screen.getByRole('button', { name: 'Entregar simulado' }));
  fireEvent.click(screen.getByRole('button', { name: 'Entregar assim' }));
  const result = screen.getByRole('region', { name: 'Resultado do simulado' });
  expect(within(result).getByText(`1 de ${total}`)).toBeVisible();
  expect(within(result).getByText(`1 errada · ${total - 2} em branco`)).toBeVisible();
  const key = screen.getByRole('region', { name: 'Gabarito comentado' });
  expect(within(key).getAllByRole('heading', { level: 4 })).toHaveLength(total);
  expect(within(key).getByText(plain(second.explanation), { exact: false })).toBeVisible();
  resumed.unmount();

  renderExam();
  expect(screen.getByRole('heading', { name: 'Resultado do simulado' })).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Refazer simulado' }));
  expect(screen.getByRole('heading', { name: plain(first.prompt) })).toHaveFocus();
  expect(screen.getByRole('progressbar')).toHaveAttribute('value', '0');
  expect(screen.queryByRole('heading', { name: 'Gabarito comentado' })).not.toBeInTheDocument();
});
