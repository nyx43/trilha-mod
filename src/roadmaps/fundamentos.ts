import { Level } from '../entity/RoadmapModel';
import { project, topic } from './curriculum';
import { resources as r } from './resources';

export const data: Level[] = [
  {
    id: 'fundamentos.arquivos-e-terminal',
    label: 'Núcleo comum: computador, arquivos e terminal',
    description:
      'Base rápida para qualquer pessoa antes de mexer com ferramentas, código, QA ou dados: pastas, caminhos e o essencial do terminal sem adivinhação.',
    items: [
      topic(
        'Arquivos, pastas e caminhos',
        'Organize pastas de projeto sem espaços, entenda extensões (`.py`, `.rs`, `.html`, `.json`) e use caminhos relativos (`.` e `..`) sem depender da máquina.',
        [r.linux, r.web],
        'Crie uma estrutura com subpasta `src` e navegue usando `pwd`, `ls`, `cd` e caminhos relativos até ler um arquivo da pasta acima.',
        'fundamentos.arquivos-e-caminhos',
      ),
      topic(
        'Editor, terminal e execução',
        'Separe escrever e salvar no editor de rodar comandos no shell: diretório atual (`cwd`), flags, `stdout`, `stderr`, `exit code` e os erros comuns de caminho.',
        [r.bash, r.linux],
        'Confira `pwd`, execute um comando com `--version`, autocompleta com `Tab` e interrompa com `Ctrl + C` sem depender de sorte.',
        'fundamentos.editor-e-terminal',
      ),
    ],
  },
  {
    id: 'fundamentos.logica-e-codigo',
    label: 'Base comum de programação',
    description:
      'Para quem vai seguir para programação (Frontend, Backend, Fullstack, React, Dados ou Rust): entenda fluxo, valores, tipos, decisões, funções e erros antes da linguagem específica.',
    items: [
      topic(
        'Como um programa roda',
        'Leia instruções de cima para baixo, separe comentários (`#`, `//`) de comandos reais e entenda o ciclo entrada → processamento → saída em interpretadores e compiladores.',
        [r.pythonCourse, r.python],
        'Preveja a saída linha a linha (PRIMM) antes de rodar e explique por que um cálculo sem `print`/`console.log`/`println!` não aparece na saída padrão.',
        'fundamentos.como-um-programa-roda',
      ),
      topic(
        'Valores, tipos, variáveis e delimitadores',
        'Diferencie texto, inteiro, decimal e booleano; entenda por que `=` guarda valor enquanto `==` compara; reconheça `""`, `()`, `{}` e `;`.',
        [r.python, r.js],
        'Corrija contas travadas por números entre aspas e trace variáveis alteradas linha por linha antes de executar.',
        'fundamentos.valores-tipos-e-variaveis',
      ),
      topic(
        'Decisões, repetições e funções',
        'Combine condições com `if`/`else`, escolha entre `for` e `while` sem laço infinito e entenda definição, chamada, parâmetros, escopo local e `return` vs `print`.',
        [r.youtubeAlgorithmsCourse, r.python],
        'Implemente uma função pura com parâmetro, decisão e `return` reutilizável e acompanhe cada volta de um laço.',
        'fundamentos.decisoes-repeticoes-e-funcoes',
      ),
      topic(
        'Lendo mensagens de erro e testando hipóteses',
        'Classifique falhas em sintaxe, execução ou lógica, encontre seu arquivo no stack trace, teste uma hipótese por vez e trave bordas com `assert`.',
        [r.pytest, r.python],
        'Diagnostique um `ZeroDivisionError` em lista vazia e um erro de borda lógica, corrigindo um ponto por vez até todas as asserções passarem.',
        'fundamentos.lendo-erros-e-testando',
      ),
    ],
  },
  project(
    'Meu primeiro fluxo organizado no projeto',
    'Una arquivos organizados, execução no terminal e uma pequena regra testável antes de iniciar sua trilha principal.',
    'Organize uma pasta com `README.md` e `src/`, execute um script salvo no `cwd` certo, provoque e diagnostique 1 erro pelo número da linha e adicione pelo menos 2 asserções (caso normal e borda).',
    [r.python, r.pytest, r.git],
    'fundamentos.projeto-fluxo-organizado',
  ),
];
