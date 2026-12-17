import * as React from 'react';
import { Container, Grid, Paper } from '@mui/material';
import { CipherAppBar } from './components/cipher-app-bar/CipherAppBar';
import { CipherControl } from './components/cipher-control/CipherControl';
import { CipherDisks } from './components/cipher-disks/CipherDisks';
import { CipherMessage } from './components/cipher-message/CipherMessage';
import { NUM_LATIN_LETTERS } from './utils/constants';
import styles from './App.module.css';

export function App() {
  const deltaAngleDeg = 360 / NUM_LATIN_LETTERS;

  const [shift, setShift] = React.useState(0);
  const [angleDeg, setAngleDeg] = React.useState(0);

  const handleClockwiseRotation = () => {
    const newShift = (shift - 1) % NUM_LATIN_LETTERS;
    setShift(newShift >= 0 ? newShift : NUM_LATIN_LETTERS + newShift);
    setAngleDeg((angleDeg + deltaAngleDeg) % 360);
  };

  const handleCounterClockwiseRotation = () => {
    setShift((shift + 1) % NUM_LATIN_LETTERS);
    setAngleDeg((angleDeg - deltaAngleDeg) % 360);
  };

  const handleReset = () => {
    setShift(0);
    setAngleDeg(0);
  };

  return (
    <>
      <CipherAppBar />
      <Container>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Paper className={styles.column}>
              <Grid container spacing={1}>
                <Grid size={{ xs: 12 }}>
                  <CipherDisks angleDeg={angleDeg} />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <CipherControl
                    onClockwiseRotation={handleClockwiseRotation}
                    onCounterClockwiseRotation={handleCounterClockwiseRotation}
                    onReset={handleReset}
                  />
                </Grid>
              </Grid>
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <Paper className={styles.column}>
              <CipherMessage shift={shift} />
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}
