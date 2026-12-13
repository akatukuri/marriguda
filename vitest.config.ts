import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'node',
    exclude: ['**/node_modules/**', '**/dist/**', '**/coverage/**', '**/.git/**'],
    setupFiles: ['src/tests/setup.ts'],
    coverage: {
      reporter: ['text', 'lcov'],
      provider: 'v8',
      include: [
        'src/features/home/content.ts',
        'src/services/http.ts',
        'src/components/SectionHeading/SectionHeading.tsx',
        'server/src/utils/password.ts',
        'server/src/validations/schemas.ts',
      ],
      thresholds: { lines: 80, functions: 80, branches: 80, statements: 80 },
    },
  },
});
