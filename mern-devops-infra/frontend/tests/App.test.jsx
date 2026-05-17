import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../src/App';

describe('App component', () => {
  it('renders the header and form', () => {
    render(<App />);
    expect(screen.getByText(/MERN DevOps Todo/i)).toBeDefined();
    expect(screen.getByText(/Create a new task/i)).toBeDefined();
  });
});
