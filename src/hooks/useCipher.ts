import { useCallback } from 'react';
import { NUM_LATIN_LETTERS } from '../utils/constants';

type UseCipherReturn = {
  transformMessage: (message: string) => string;
};

export function useCipher(shift: number): UseCipherReturn {
  const transformLatinLetter = useCallback(
    (letter: string, offset: string) => {
      const charCodeOffset = offset.charCodeAt(0);

      let distance =
        (letter.charCodeAt(0) - charCodeOffset + shift) % NUM_LATIN_LETTERS;

      distance = distance >= 0 ? distance : NUM_LATIN_LETTERS + distance;

      return String.fromCharCode(charCodeOffset + distance);
    },
    [shift],
  );

  const tryTransformLetter = useCallback(
    (letter: string): string => {
      if (/[A-Z]/.test(letter)) {
        return transformLatinLetter(letter, 'A');
      }

      if (/[a-z]/.test(letter)) {
        return transformLatinLetter(letter, 'a');
      }

      return letter;
    },
    [transformLatinLetter],
  );

  const transformMessage = useCallback(
    (message: string): string => {
      return Array.from(message)
        .map((letter) => tryTransformLetter(letter))
        .join('');
    },
    [tryTransformLetter],
  );

  return { transformMessage };
}
