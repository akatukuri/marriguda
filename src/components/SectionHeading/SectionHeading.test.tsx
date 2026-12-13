// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SectionHeading } from './SectionHeading';

describe('SectionHeading', () => {
  it('renders a heading, supporting copy and an eyebrow label', () => {
    render(
      <SectionHeading
        eyebrow="A warm welcome"
        title="Meet the village"
        description="A short introduction."
      />,
    );
    expect(screen.getByText('A warm welcome')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Meet the village' })).toBeInTheDocument();
    expect(screen.getByText('A short introduction.')).toBeInTheDocument();
  });
});
