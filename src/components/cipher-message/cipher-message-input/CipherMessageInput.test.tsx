import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CipherMessageInput } from './CipherMessageInput';
import type { CipherDirection } from '../../../types/CipherDirection';

const shift = 3;
const alphabet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const shiftedAlphabet = 'defghijklmnopqrstuvwxyzabcDEFGHIJKLMNOPQRSTUVWXYZABC';

test('encrypt alphabet', async () => {
  const user = userEvent.setup();
  const direction: CipherDirection = 'encrypt';
  render(<CipherMessageInput shift={shift} direction={direction} />);
  await user.type(screen.getByLabelText('Geheime Nachricht'), alphabet);
  const textField = screen.getByLabelText('Verschlüsselte Nachricht');
  expect(textField).toHaveValue(shiftedAlphabet);
});

test('decrypt alphabet', async () => {
  const user = userEvent.setup();
  const direction: CipherDirection = 'decrypt';
  render(<CipherMessageInput shift={shift} direction={direction} />);
  await user.type(screen.getByLabelText('Geheime Nachricht'), shiftedAlphabet);
  const textField = screen.getByLabelText('Entschlüsselte Nachricht');
  expect(textField).toHaveValue(alphabet);
});

test('non-latin letters', async () => {
  const user = userEvent.setup();
  const direction: CipherDirection = 'decrypt';
  render(<CipherMessageInput shift={shift} direction={direction} />);
  const otherLetters = 'äöüßÄÖÜ ,.;:!?';
  await user.type(screen.getByLabelText('Geheime Nachricht'), otherLetters);
  const textField = screen.getByLabelText('Entschlüsselte Nachricht');
  expect(textField).toHaveValue(otherLetters);
});
