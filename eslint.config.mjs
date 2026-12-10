// Single lint config for the whole repository. Modules add their blocks after codeStandards().
import { codeStandards } from '@ai-boilerplate-sandbox/eslint-config';

export default codeStandards({ rootDir: import.meta.dirname });
