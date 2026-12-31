import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./components/Home/Home', () => () => <h1>Home</h1>);
jest.mock('./components/About/About', () => () => null);
jest.mock('./components/Projects/Projects', () => () => null);
jest.mock('./components/Resume/ResumeNew', () => () => null);

test('renders the home route and portfolio attribution', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Home' })).toBeInTheDocument();
  expect(screen.getByText(/Designed and Developed by Samrat Malla/i)).toBeInTheDocument();
});
