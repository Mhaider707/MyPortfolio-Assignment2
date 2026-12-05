import { TextDecoder, TextEncoder } from 'node:util';
import { expect, jest, test } from '@jest/globals';
import { render, screen } from '@testing-library/react';

// React Router needs these APIs in Jest's simulated browser.
Object.assign(globalThis, { TextDecoder, TextEncoder });

const { MemoryRouter } = jest.requireActual('react-router-dom');
const Home = jest.requireActual('./Home').default;

test('Home shows the welcome heading and a link to About Me', () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <Home />
    </MemoryRouter>
  );

  const heading = screen.getByRole('heading', {
    name: 'Welcome to my portfolio',
  });
  const aboutLink = screen.getByRole('link', {
    name: 'Learn more about me',
  });

  expect(heading).toBeTruthy();
  expect(aboutLink.getAttribute('href')).toBe('/about');
});