import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, beforeEach } from 'vitest';
import { EntryPathPanel, LessonPrerequisiteBanner } from '../components/Lesson/EntryPathPanel';
import LessonPage from '../pages/LessonPage';
import { isManagedBackupKey } from '../offline/backup';
import { findLesson } from '.';
import {
  courseEntryConfigs,
  detectPrerequisiteCycles,
  ENTRY_PATH_STORAGE_KEY,
  getEntryPath,
  getLessonPrerequisites,
  lessonPrerequisites,
} from './prerequisites';
import { lessonStoreKey, readLessons, updateLesson } from './progress';

describe('Base comum, pré-requisitos e dois percursos (zero × basico)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('mantém grafo de pré-requisitos acíclico e com destinos válidos', async () => {
    expect(detectPrerequisiteCycles()).toEqual([]);

    for (const [lessonId, refs] of Object.entries(lessonPrerequisites)) {
      expect(findLesson(lessonId)).toBeDefined();
      for (const ref of refs) {
        const dependency = findLesson(ref.lessonId);
        expect(dependency).toBeDefined();
        if (dependency && ref.sectionId) {
          const { content } = await dependency.load();
          expect(content.sections.map(({ id }) => id)).toContain(ref.sectionId);
        }
      }
    }

    for (const config of Object.values(courseEntryConfigs)) {
      for (const ref of config.foundationLinks) {
        const dependency = findLesson(ref.lessonId);
        expect(dependency).toBeDefined();
        if (dependency && ref.sectionId) {
          const { content } = await dependency.load();
          expect(content.sections.map(({ id }) => id)).toContain(ref.sectionId);
        }
      }
      for (const q of config.quickCheck) {
        expect(findLesson(q.reviewLessonId)).toBeDefined();
      }
    }

    expect(isManagedBackupKey(ENTRY_PATH_STORAGE_KEY)).toBe(true);
  });

  it('não força programação imperativa em aulas e módulos não programadores', () => {
    const imperativeIds = new Set([
      'fundamentos-valores-tipos-e-variaveis',
      'fundamentos-decisoes-repeticoes-e-funcoes',
      'python-do-zero',
      'js-valores-e-variaveis',
      'rust-do-zero',
    ]);

    for (const nonCodingLesson of [
      'fundamentos-de-teste',
      'tecnicas-e-riscos',
      'exploratorio-e-relato-de-bugs',
      'como-a-web-funciona',
      'req-elicitacao-casos-de-uso-e-invest',
      'carreira-em-dados',
    ]) {
      const prereqs = getLessonPrerequisites(nonCodingLesson);
      const forcedProgramming = prereqs.filter(
        (p) => p.kind === 'required' && imperativeIds.has(p.lessonId),
      );
      expect(forcedProgramming).toEqual([]);
    }
  });

  it('permite alternar zero ↔ basico de forma reversível sem marcar aulas como concluídas', () => {
    render(
      <MemoryRouter>
        <EntryPathPanel courseId="rust" />
      </MemoryRouter>,
    );

    const zeroBtn = screen.getByRole('button', { name: 'Estou começando do zero' });
    const basicoBtn = screen.getByRole('button', { name: 'Já conheço o básico' });
    expect(zeroBtn).toHaveAttribute('aria-pressed', 'true');
    expect(basicoBtn).toHaveAttribute('aria-pressed', 'false');

    // No modo zero, lista pré-requisitos e recomendados com links reais
    expect(screen.getByText('Pré-requisitos essenciais antes de avançar')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Arquivos, pastas e caminhos/i })).toHaveAttribute(
      'href',
      '/aula/fundamentos-arquivos-e-caminhos?trilha=fundamentos#caminhos-absolutos-e-relativos',
    );

    // Alterna para Já conheço o básico e responde a checagem rápida
    fireEvent.click(basicoBtn);
    expect(getEntryPath('rust')).toBe('basico');
    expect(basicoBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('O que muda de particularidade nesta tecnologia')).toBeInTheDocument();

    fireEvent.click(screen.getByText(/Checagem rápida opcional/i));
    fireEvent.click(
      screen.getByRole('button', {
        name: /Na pasta atual do terminal/i,
      }),
    );
    expect(screen.getByText(/Boa!/i)).toBeInTheDocument();

    // Regra de ouro: pular revisão NUNCA grava done falso em trilha-lessons:v1
    expect(localStorage.getItem(lessonStoreKey)).toBeNull();
    expect(readLessons().lessons['fundamentos-arquivos-e-caminhos']?.done).toBeUndefined();

    // Pode voltar livremente para "Estou começando do zero"
    fireEvent.click(zeroBtn);
    expect(getEntryPath('rust')).toBe('zero');
    expect(zeroBtn).toHaveAttribute('aria-pressed', 'true');
  });

  it('mantém a preparação visível ao entrar pelo link de uma seção posterior', async () => {
    render(
      <MemoryRouter initialEntries={['/aula/rust-do-zero?trilha=rust#programa-e-valores']}>
        <Routes>
          <Route path="/aula/:lesson" element={<LessonPage />} />
        </Routes>
      </MemoryRouter>,
    );

    await screen.findByRole('heading', { name: /Cada símbolo de.*antes de escrever/ });
    const notice = screen.getByRole('complementary', { name: /Pré-requisitos e recomendações/ });
    expect(
      within(notice).getByRole('link', { name: 'Editor, terminal e execução' }),
    ).toHaveAttribute(
      'href',
      '/aula/fundamentos-editor-e-terminal?trilha=fundamentos#anatomia-do-comando',
    );
  });

  it('exibe links de pré-requisitos em acesso direto a uma aula e atualiza quando concluídos', () => {
    const view = render(
      <MemoryRouter>
        <LessonPrerequisiteBanner lessonId="rust-do-zero" courseId="rust" />
      </MemoryRouter>,
    );

    const aside = screen.getByRole('complementary', {
      name: /Pré-requisitos e recomendações desta aula/i,
    });
    expect(within(aside).getByText('Pré-requisito')).toBeInTheDocument();
    expect(within(aside).getByText('Recomendado antes')).toBeInTheDocument();
    expect(
      within(aside).getByRole('link', { name: 'Arquivos, pastas e caminhos' }),
    ).toHaveAttribute(
      'href',
      '/aula/fundamentos-arquivos-e-caminhos?trilha=fundamentos#caminhos-absolutos-e-relativos',
    );

    // Quando o aluno realmente conclui os pré-requisitos, eles deixam de aparecer como pendentes
    updateLesson('fundamentos-arquivos-e-caminhos', (r) => ({ ...r, done: '2026-11-29' }));
    updateLesson('fundamentos-editor-e-terminal', (r) => ({ ...r, done: '2026-11-29' }));
    updateLesson('fundamentos-valores-tipos-e-variaveis', (r) => ({ ...r, done: '2026-11-29' }));
    view.rerender(
      <MemoryRouter>
        <LessonPrerequisiteBanner lessonId="rust-do-zero" courseId="rust" />
      </MemoryRouter>,
    );
    expect(
      screen.queryByRole('complementary', { name: /Pré-requisitos e recomendações desta aula/i }),
    ).toBeNull();
  });
});
