import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CipherMessage } from './CipherMessage';

const shift = 3;
const alphabet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const shiftedAlphabet = 'defghijklmnopqrstuvwxyzabcDEFGHIJKLMNOPQRSTUVWXYZABC';

test('encrypt alphabet', async () => {
  const user = userEvent.setup();
  render(<CipherMessage shift={shift} />);
  await user.type(screen.getByLabelText('Geheime Nachricht'), alphabet);
  await user.click(screen.getByText('Verschlüsseln'));
  const textField = screen.getByLabelText('Verschlüsselte Nachricht');
  expect(textField).toHaveValue(shiftedAlphabet);
});

test('decrypt alphabet', async () => {
  const user = userEvent.setup();
  render(<CipherMessage shift={shift} />);
  await user.type(screen.getByLabelText('Geheime Nachricht'), shiftedAlphabet);
  await user.click(screen.getByText('Entschlüsseln'));
  const textField = screen.getByLabelText('Entschlüsselte Nachricht');
  expect(textField).toHaveValue(alphabet);
});

test('render shift', () => {
  render(<CipherMessage shift={shift} />);
  const textContent = `Anzahl Verschiebungen: ${shift}`;
  expect(screen.getByTestId('shift')).toHaveTextContent(textContent);
});
