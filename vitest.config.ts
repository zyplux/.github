import { loadCoverageFiles } from '@zyplux/cz/coverage-files';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    coverage: {
      enabled: true,
      include: await loadCoverageFiles(import.meta.dirname),
      provider: 'istanbul',
      thresholds: {
        branches: 90,
        functions: 90,
        lines: 90,
        statements: 90,
      },
    },
    projects: ['tests/apply-org-rulesets', 'tests/zyplux'],
    restoreMocks: true,
    unstubEnvs: true,
    unstubGlobals: true,
  },
});
