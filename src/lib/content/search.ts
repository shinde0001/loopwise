import { getCourse, getLanguages, getTasks, writtenLessons } from "./load";
import { LEVEL_NAMES, levelsOf } from "./schema";
import type { SearchItem } from "./search-match";

/** Everything a student can look for: languages, levels, lessons and planned topics. */
export function searchItems(): SearchItem[] {
  return getLanguages().flatMap((l) => [
    { title: l.name, where: "Language", href: `/learn/${l.id}`, ready: true },
    ...levelsOf(l).flatMap((lv) => {
      const level = `${l.name} ${LEVEL_NAMES[lv]}`;
      const href = `/learn/${l.id}/${lv}`;
      const course = getCourse(l.id, lv);
      const written = writtenLessons(l.id, lv);
      return [
        { title: level, where: "Level", href, ready: true },
        ...(course
          ? course.modules.flatMap((m) => m.lessons).map((x) => ({ title: x.title, where: level, href: written.has(x.id) ? `${href}/${x.id}` : href, ready: written.has(x.id) }))
          : l.levels[lv]!.topics.map((t) => ({ title: t, where: level, href, ready: false }))),
        ...getTasks(l.id, lv).map((t) => ({ title: t.title, where: `${level}, ${t.kind}`, href: `${href}/task/${t.id}`, ready: true })),
      ];
    }),
  ]);
}
