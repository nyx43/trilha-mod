import { roadmapGuides } from '../../roadmaps/guides';
import { roadmapTitles } from '../../roadmaps/titles';

// Carreiras primeiro; base comum, especialização e preparação complementar depois.
const featuredRoadmaps = [
  'fundamentos',
  'frontend',
  'backend',
  'fullstack',
  'test',
  'devops',
  'data-engineer',
  'react',
  'entrevistas',
  'es-26-2',
  'rust',
] as const;

const complementary: readonly string[] = ['fundamentos', 'react', 'entrevistas', 'es-26-2', 'rust'];

export const mainRoadmapsData = featuredRoadmaps.map((name) => {
  const guide = roadmapGuides[name];
  return {
    id: name,
    title: roadmapTitles[name],
    kind: guide?.kind || 'Trilha',
    audience: guide?.audience || '',
    outcome: guide?.outcome || '',
    description: guide ? `${guide.audience} ${guide.start}` : '',
    url: `/roadmap/${name}`,
    group: complementary.includes(name) ? ('complement' as const) : ('career' as const),
  };
});
