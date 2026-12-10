// A demand folder is `<AAAA-MM-DD>-<slug>` (contract §4); anything else (template/) is not a demand
export const DEMAND_FOLDER = /^(\d{4}-\d{2}-\d{2})-(.+)$/u;

export const FEATURES_DIR = ['.sdd', 'features'];

export const MESSAGES = {
  empty: 'Nenhuma demanda em .sdd/features/.\n',
};
