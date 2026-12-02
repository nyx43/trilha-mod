import { spawnSync } from 'child_process';
import { mkdtempSync, rmSync } from 'fs';
import { tmpdir } from 'os';
import { join, resolve } from 'path';
import { createContext, runInContext } from 'node:vm';
import { loadSql, runSql } from '../components/Lesson/sqlRunner';
import { lessons } from '.';
import { LessonBlock } from './types';

type Runnable = Extract<LessonBlock, { type: 'sql' | 'python' }>;

const blocks: Array<[string, Runnable]> = [];

it('exige que o mini-roteador preserve os valores enviados em POST', async () => {
  const lesson = lessons.find(({ id }) => id === 'node-e-express');
  const content = (await lesson?.load())?.content;
  const task = content?.sections
    .flatMap(({ blocks }) => blocks)
    .find((block) => block.activityId === 'mini-roteador:1');
  if (task?.type !== 'playground' || !task.solution?.js || !task.js || !task.checks) {
    throw new Error('Mini-roteador ausente no catálogo');
  }
  const checks = task.checks;
  function avaliar(script: string) {
    const contexto = createContext({ console: { log: () => undefined } });
    runInContext(script, contexto, { timeout: 500 });
    return checks.map(({ test }) =>
      runInContext(`(() => {${test}})()`, contexto, { timeout: 500 }),
    );
  }

  const gabarito = task.solution.js;
  const trocaValor = gabarito.replace(
    'descricao: descricao.trim(), valor }',
    'descricao: descricao.trim(), valor: 1 }',
  );
  expect(trocaValor).not.toBe(gabarito);
  expect(avaliar(gabarito)).toEqual([true, true, true, true]);
  expect(avaliar(trocaValor)).toEqual([true, true, true, false]);
  expect(avaliar(task.js)).toEqual([false, false, false, false]);
});

beforeAll(async () => {
  for (const lesson of lessons) {
    const content = await lesson.load().then(
      (module) => module.content,
      () => undefined,
    );
    content?.sections.forEach((section) =>
      section.blocks.forEach((block, index) => {
        if ((block.type === 'sql' || block.type === 'python') && block.checks?.length)
          blocks.push([`${lesson.id} › ${section.id}[${index}]`, block]);
      }),
    );
  }
});

const pythonHarness = `
import builtins, contextlib, io, json, sys
data = json.loads(sys.argv[1])
def no_input(*args):
    raise RuntimeError('input() não funciona aqui')
builtins.input = no_input
out = io.StringIO()
scope = {}
error = None
try:
    with contextlib.redirect_stdout(out):
        exec(data['code'], scope)
except Exception as failure:
    error = repr(failure)
scope['__saida__'] = out.getvalue()
scope['__codigo__'] = data['code']
checks = []
for test in data['tests']:
    try:
        checks.append(False if error else bool(eval(test, scope)))
    except Exception:
        checks.append(False)
print(json.dumps({'error': error, 'checks': checks}))
`;

const hasPython = spawnSync('python3', ['--version']).status === 0;

function runPythonLocally(code: string, tests: string[], where: string) {
  const cwd = mkdtempSync(join(tmpdir(), 'trilha-python-'));
  try {
    const run = spawnSync('python3', ['-c', pythonHarness, JSON.stringify({ code, tests })], {
      cwd,
      stdio: ['ignore', 'pipe', 'pipe'],
      timeout: 8000,
      encoding: 'utf8',
    });
    if (run.error || run.status !== 0) {
      throw new Error(
        `${where}: execução do Python interrompida (${
          run.error?.message ?? run.signal ?? run.status
        }). ${run.stderr ?? ''}`,
      );
    }
    const last = run.stdout.trim().split('\n').pop();
    if (!last) throw new Error(`${where}: o teste do Python não produziu um resultado.`);
    return JSON.parse(last) as { error: string | null; checks: boolean[] };
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}

describe('Exercícios de SQL e Python', () => {
  it('aceita a frase do primeiro programa em minúsculas e rejeita uma frase diferente', () => {
    if (!hasPython) return;
    const exercise = blocks.find(
      ([where, block]) =>
        where.startsWith('python-do-zero › ') && block.activityId === 'primeiro-programa:4',
    )?.[1];
    if (exercise?.type !== 'python' || !exercise.checks) {
      throw new Error('O exercício do primeiro programa em Python não foi encontrado.');
    }

    const checks = exercise.checks.map(({ test }) => test);
    const run = (phrase: string) =>
      runPythonLocally(
        exercise.code + `print("${phrase}")\nprint(7*8)\n`,
        checks,
        'Primeiro programa em Python',
      );

    expect(run('estou aprendendo python')).toEqual({ error: null, checks: [true, true] });
    expect(run('estou aprendendo javascript')).toEqual({ error: null, checks: [false, true] });
  });

  it('verifica os saldos gravados e diferencia confirmar de desfazer uma transferência', async () => {
    const confirmacao = blocks.find(
      ([, block]) => block.activityId === 'java-sql-n1-transferencia-confirmada',
    )?.[1];
    const cancelamento = blocks.find(
      ([, block]) => block.activityId === 'java-sql-n1-transferencia-cancelada',
    )?.[1];
    if (
      confirmacao?.type !== 'sql' ||
      !confirmacao.solution ||
      cancelamento?.type !== 'sql' ||
      !cancelamento.solution
    ) {
      throw new Error('Exercícios de transferência em SQLite não encontrados.');
    }

    const SQL = await loadSql((file) => resolve(__dirname, '../../node_modules/sql.js/dist', file));
    const executar = (block: typeof confirmacao, consulta: string) =>
      runSql(
        SQL,
        block.setup,
        consulta,
        (block.checks || []).map((check) => check.test),
      ).checks;

    expect(
      executar(
        confirmacao,
        `-- BEGIN e COMMIT citados apenas no comentário
SELECT 'C-01', -50 UNION ALL SELECT 'C-02', 300;`,
      ),
    ).toEqual([false, false]);

    const semTransacao = confirmacao.solution
      .replace('BEGIN TRANSACTION;', '')
      .replace('COMMIT;', '');
    expect(executar(confirmacao, semTransacao)).toEqual([true, false]);

    const confirmarEmVezDeDesfazer = cancelamento.solution.replace('ROLLBACK;', 'COMMIT;');
    expect(executar(cancelamento, confirmarEmVezDeDesfazer)).toEqual([true, false]);
  });

  it('a solução cumpre todos os objetivos e o código inicial não', async () => {
    const SQL = await loadSql((file) => resolve(__dirname, '../../node_modules/sql.js/dist', file));
    const failures: string[] = [];
    for (const [where, block] of blocks) {
      const tests = (block.checks || []).map((check) => check.test);
      if (block.type === 'python' && !hasPython) continue;
      const attempt = (code: string) =>
        block.type === 'sql'
          ? runSql(SQL, block.setup, code, tests)
          : runPythonLocally(code, tests, where);
      const solved = attempt(block.solution || '');
      if (solved.error) failures.push(`${where}: a solução dá erro (${solved.error})`);
      solved.checks.forEach((ok, index) => {
        if (!ok) failures.push(`${where}: a solução não cumpre "${block.checks?.[index].label}"`);
      });
      const starter = attempt(block.type === 'sql' ? block.query : block.code);
      if (starter.checks.length && starter.checks.every(Boolean))
        failures.push(`${where}: o código inicial já cumpre todos os objetivos`);
    }
    expect(failures).toEqual([]);
  }, 60000);
});
