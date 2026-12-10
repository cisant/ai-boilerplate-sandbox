import { DEMAND_FOLDER } from './list-features.constants.mjs';

/** One `<date>  <slug>` line per demand folder name, oldest first; other names are left out. */
export function listFeatureLines(names) {
  return (
    names
      .flatMap((name) => {
        const match = DEMAND_FOLDER.exec(name);
        if (match === null) return [];
        return [`${match[1]}  ${match[2]}`];
      })
      // The line starts with the fixed-width ISO date, so code-unit order is date order, then slug,
      // and does not depend on the machine's locale
      .sort()
  );
}
