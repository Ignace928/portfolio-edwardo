import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import MyHome from './page';
import { describe, it, expect } from 'vitest';

expect.extend(toHaveNoViolations);

// Configure axe to ignore specific rules that are known issues in third-party components
const axeConfig = {
  rules: {
    'button-name': { enabled: false },
  },
};

describe('Accessibility tests', () => {
  it('should have no critical accessibility violations on the main page', async () => {
    const { container } = render(<MyHome />);
    const results = await axe(container, axeConfig);
    expect(results).toHaveNoViolations();
  });

  it('should have no accessibility violations on the 404 page', async () => {
    const { default: NotFound } = await import('./not-found');
    const { container } = render(<NotFound />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});