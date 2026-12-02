import { RoadmapCatalog } from '../learning/types';
import type { Course } from './courses';
import { personalizedSemesterId, personalizedTailwindId, semesterCourseId } from './personalized';
import { LessonMeta } from './types';

/**
 * A trail's course follows the trail: stage by stage, group by group, each lesson listed once
 * under the first group it teaches.
 */
export function deriveCourses(catalogs: RoadmapCatalog[], lessons: LessonMeta[]): Course[] {
  const personalLesson = lessons.find(({ id }) => id === personalizedTailwindId);
  const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]));
  const courses = catalogs
    .map((catalog) => {
      const seen = new Set<string>();
      const groups: Record<string, string> = {};
      const modules = catalog.stages
        .map((stage) => {
          const lessonIds = stage.groupIds.flatMap((groupId) =>
            lessons
              .filter(
                (lesson) =>
                  (catalog.id === personalizedSemesterId || lesson.id !== personalizedTailwindId) &&
                  lesson.groupIds.includes(groupId) &&
                  !seen.has(lesson.id),
              )
              .map((lesson) => {
                seen.add(lesson.id);
                groups[lesson.id] = groupId;
                return lesson.id;
              }),
          );
          return {
            title: stage.title,
            description: stage.description || byId.get(lessonIds[0])?.summary || '',
            ...(stage.optional ? { optional: true } : {}),
            lessonIds,
          };
        })
        .filter((module) => module.lessonIds.length > 0);
      return { id: catalog.id, title: catalog.title, modules, groups };
    })
    .filter((course) => course.modules.length > 0)
    .flatMap((course) => {
      if (course.id !== personalizedSemesterId) return [course];
      return course.modules.flatMap((module) =>
        module.lessonIds.map((lessonId) => ({
          id: semesterCourseId(lessonId),
          title: byId.get(lessonId)?.title ?? lessonId,
          modules: [{ ...module, lessonIds: [lessonId] }],
          groups: { [lessonId]: course.groups[lessonId] },
        })),
      );
    });

  if (!personalLesson) return courses;
  const { id, title, summary, groupIds } = personalLesson;
  return [
    ...courses,
    {
      id,
      title,
      modules: [{ title, description: summary, lessonIds: [id] }],
      groups: { [id]: groupIds[0] },
    },
  ];
}
