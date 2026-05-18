import '@testing-library/jest-dom/vitest'; import { afterEach, expect } from 'vitest'; import { cleanup } from '@testing-library/react'; import { axe, toHaveNoViolations } from 'vitest-axe';

afterEach(() => cleanup()); expect.extend({ toHaveNoViolations });