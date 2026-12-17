import { useCallback, useMemo, useState } from 'react';
import { useCipher } from '../../../hooks/useCipher';
import type { CipherDirection } from '../../../types/CipherDirection';

type UseCipherMessageInputOptions = {
  shift: number;
  direction: CipherDirection;
};

type UseCipherMessageInputReturn = {
  message: string;
  handleMessageChange: (message: string) => void;
  encrypt: boolean;
  transformedMessage: string;
};

export function useCipherMessageInput({
  shift,
  direction,
}: UseCipherMessageInputOptions): UseCipherMessageInputReturn {
  const [message, setMessage] = useState('');

  const handleMessageChange = useCallback(
    (newMessage: string) => setMessage(newMessage),
    [setMessage],
  );

  const encrypt = useMemo(() => direction === 'encrypt', [direction]);
  const { transformMessage } = useCipher(encrypt ? shift : -shift);

  const transformedMessage = useMemo(
    () => transformMessage(message),
    [transformMessage, message],
  );

  return { message, handleMessageChange, encrypt, transformedMessage };
}
