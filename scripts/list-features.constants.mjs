export const FEATURES_DIR = '.sdd/features';

// A demand folder is `<AAAA-MM-DD>-<slug>` (contract §4); anything else, like `template/`, is not one
export const FEATURE_NAME = /^(\d{4}-\d{2}-\d{2})-(.+)$/u;

export const MESSAGES = {
  empty: 'Nenhuma demanda em .sdd/features/.\n',
};
