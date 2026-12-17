import { Box, TextField } from '@mui/material';
import type { CipherDirection } from '../../../types/CipherDirection';
import styles from './CipherMessageInput.module.css';
import { useCipherMessageInput } from './useCipherMessageInput';

type CipherMessageInputProps = {
  shift: number;
  direction: CipherDirection;
};

export function CipherMessageInput(props: CipherMessageInputProps) {
  const { message, handleMessageChange, encrypt, transformedMessage } =
    useCipherMessageInput(props);

  return (
    <Box
      role="tabpanel"
      id={`${encrypt ? 'encrypt' : 'decrypt'}-tabpanel`}
      aria-labelledby={`${encrypt ? 'encrypt' : 'decrypt'}-tab`}
      sx={{ padding: '1rem 0' }}
    >
      <Box sx={{ margin: '1rem 0' }}>
        <TextField
          id="message"
          className={styles.cipherMessageInput}
          value={message}
          onChange={(event) => handleMessageChange(event.target.value)}
          label="Geheime Nachricht"
          placeholder="Hier kannst du deine geheime Nachricht eingeben."
          variant="outlined"
          rows={5}
          multiline
        />
      </Box>
      <Box sx={{ margin: '1rem 0' }}>
        <TextField
          id="transformed-message"
          className={styles.cipherMessageInput}
          value={transformedMessage}
          variant="outlined"
          label={
            encrypt ? 'Verschlüsselte Nachricht' : 'Entschlüsselte Nachricht'
          }
          rows={5}
          multiline
          disabled
        />
      </Box>
    </Box>
  );
}
