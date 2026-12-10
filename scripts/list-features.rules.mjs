import { DEMAND_FOLDER } from './list-features.constants.mjs';

/** One `<date>  <slug>` line per demand folder name, oldest first; other names are left out. */
export function listFeatureLines(names) {
  return names
    .flatMap((name) => {
      const match = DEMAND_FOLDER.exec(name);
      if (match === null) return [];
      return [{ date: match[1] ?? '', slug: match[2] ?? '' }];
    })
    .sort((left, right) => left.date.localeCompare(right.date) || left.slug.localeCompare(right.slug))
    .map(({ date, slug }) => `${date}  ${slug}`);
}
