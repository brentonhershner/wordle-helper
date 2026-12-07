import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';

// Expected counts were computed independently from src/lib/words.js.
const letterInputs = (container) => container.querySelectorAll('input.letter');
const setLetter = (container, position, letter) =>
  fireEvent.change(letterInputs(container)[position], { target: { value: letter } });
const setField = (container, selector, value) =>
  fireEvent.change(container.querySelector(selector), { target: { value } });

test('located letters keep only words with those letters in place', () => {
  const { container } = render(<App />);
  setLetter(container, 0, 'c');
  setLetter(container, 2, 'a');
  expect(screen.getByText('36 possible words')).toBeInTheDocument();
  screen.getAllByRole('listitem').forEach((li) => {
    expect(li.textContent[0]).toBe('C');
    expect(li.textContent[2]).toBe('A');
  });
});

test('all five located letters narrow to a single word', () => {
  const { container } = render(<App />);
  'crane'.split('').forEach((letter, i) => setLetter(container, i, letter));
  expect(screen.getByText('1 possible words')).toBeInTheDocument();
  expect(screen.getByRole('listitem')).toHaveTextContent('CRANE');
});

test('rejected letters remove every word containing them', () => {
  const { container } = render(<App />);
  setField(container, 'input.rejects', 'aeiou');
  expect(screen.getByText('12 possible words')).toBeInTheDocument();
  screen.getAllByRole('listitem').forEach((li) => {
    expect(li.textContent).not.toMatch(/[AEIOU]/);
  });
});

test('repeated misplaced letters require that many copies', () => {
  const { container } = render(<App />);
  setField(container, 'input.misplaced', 'ee');
  expect(screen.getByText('172 possible words')).toBeInTheDocument();
});

test('filters combine', () => {
  const { container } = render(<App />);
  setLetter(container, 0, 's');
  setField(container, 'input.misplaced', 't');
  setField(container, 'input.rejects', 'e');
  expect(screen.getByText('79 possible words')).toBeInTheDocument();
});

test('rejected letters are deduplicated and uppercased', () => {
  const { container } = render(<App />);
  setField(container, 'input.rejects', 'aab');
  expect(container.querySelector('input.rejects')).toHaveValue('AB');
});
