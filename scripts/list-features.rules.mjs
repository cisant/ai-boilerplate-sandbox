import { FEATURE_NAME } from './list-features.constants.mjs';

/** One `<AAAA-MM-DD>  <slug>` line per demand folder name, oldest first; other names are left out. */
export function toFeatureLines(names) {
  return names
    .map((name) => FEATURE_NAME.exec(name))
    .filter((match) => match !== null)
    .map(([, date, slug]) => `${date}  ${slug}`)
    .sort();
}
