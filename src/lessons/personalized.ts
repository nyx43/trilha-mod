export const personalizedPath = '/personalizado';
export const personalizedSemesterId = 'es-26-2';
export const personalizedTailwindId = 'tailwind-na-pratica';

const semesterCoursePrefix = `${personalizedSemesterId}-`;

export function semesterCourseId(lessonId: string): string {
  return `${semesterCoursePrefix}${lessonId}`;
}

export function isSemesterCourse(id: string): boolean {
  return id.startsWith(semesterCoursePrefix);
}

export function isPersonalizedCourse(id: string): boolean {
  return id === personalizedSemesterId || id === personalizedTailwindId || isSemesterCourse(id);
}
