export function percursoClipId(
  stageSlug: string,
  part: 'foco' | 'resumo' | 'exemplo' | 'exercicio' | 'resolucao',
) {
  return `percurso:${stageSlug}:${part}`;
}
