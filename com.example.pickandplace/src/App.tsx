/*
  BSD 3-Clause License
  Copyright (c) 2023, Doosan Robotics Inc.
*/

import React, { useState } from 'react';
import { Button } from '@mui/material';
import { useTranslation } from 'react-i18next';
import styles from './assets/styles/styles.module.scss';

// DART API
import {
  ModuleContext,
  Context,
  ProgramStopType,
  IProgramManager,
} from 'dart-api';

// DRL utils + programs
import DrlUtils from './DrlUtils';
import BratwurstNeumatico from './Bratwurst_Neumatico.drl';
import BratwurstMagnetico from './Bratwurst_Magnetico.drl';
import ChangeGripper from './Change_Gripper.drl';

interface IAppProps {
  moduleContext: ModuleContext;
}

function App(props: IAppProps) {
  const { moduleContext } = props;
  const { t } = useTranslation(moduleContext.packageName);
  const drl = DrlUtils.getInstance();

  // Estado opcional para deshabilitar RUN mientras corre
  const [runningNeo, setRunningNeo] = useState(false);
  const [runningMag, setRunningMag] = useState(false);

  // Helper para obtener el Program Manager
  const getProgramManager = () =>
    moduleContext.getSystemManager(Context.PROGRAM_MANAGER) as IProgramManager;

  // ---------------- RUN ----------------
  const runNeumatico = async () => {
    try {
      setRunningNeo(true);
      await drl.runProgram(moduleContext, BratwurstNeumatico, [], null, false);
    } finally {
      setRunningNeo(false);
    }
  };

  const runMagnetico = async () => {
    try {
      setRunningMag(true);
      await drl.runProgram(moduleContext, BratwurstMagnetico, [], null, false);
    } finally {
      setRunningMag(false);
    }
  };

  const runChangegripper = async () => {
    await drl.runProgram(moduleContext, ChangeGripper, [], null, false);
  };

  // ---------------- STOP ----------------
  const stopQuick = async () => {
    try {
      const pm = getProgramManager();
      if (pm?.stopProgram) {
        await pm.stopProgram(ProgramStopType.QUICK);
      }
    } catch (err) {
      console.error('stopQuick failed', err);
    }
  };

  const stopSlow = async () => {
    try {
      const pm = getProgramManager();
      if (pm?.stopProgram) {
        await pm.stopProgram(ProgramStopType.SLOW);
      }
    } catch (err) {
      console.error('stopSlow failed', err);
    }
  };

  return (
    <div className={styles.mainContainer}>
      <div className={styles.programStack}>
        {/* ---- Programa Neumático (JGP-100) ---- */}
        <div className={styles.programBlock}>
          <div className={styles.programTitle}>{t('neumaticoTitle')}</div>
          <div className={styles.row}>
            <Button
              onClick={runNeumatico}
              variant="contained"
              className={styles.programButtonJGP}
              disabled={runningNeo}
            >
              {t('neumaticoButton')}
            </Button>
            <Button
              onClick={stopQuick}
              variant="contained"
              className={styles.stopButton}
            >
              {t('stopQuick') || 'Stop (Quick)'}
            </Button>
            <Button
              onClick={stopSlow}
              variant="contained"
              className={styles.stopButtonAlt}
            >
              {t('stopSlow') || 'Stop (Slow)'}
            </Button>
          </div>
        </div>

        {/* ---- Change Gripper Pose ---- */}
        <div className={styles.programBlock}>
          <div className={styles.programTitle}>{t('changegripperTitle')}</div>
          <div className={styles.row}>
            <Button
              onClick={runChangegripper}
              variant="contained"
              className={styles.programButtonCG}
            >
              {t('changegripperButton')}
            </Button>
          </div>
        </div>

        {/* ---- Programa Magnético (EMH-DP) ---- */}
        <div className={styles.programBlock}>
          <div className={styles.programTitle}>{t('magneticoTitle')}</div>
          <div className={styles.row}>
            <Button
              onClick={runMagnetico}
              variant="contained"
              className={styles.programButtonEMH}
              disabled={runningMag}
            >
              {t('magneticoButton')}
            </Button>
            <Button
              onClick={stopQuick}
              variant="contained"
              className={styles.stopButton}
            >
              {t('stopQuick') || 'Stop (Quick)'}
            </Button>
            <Button
              onClick={stopSlow}
              variant="contained"
              className={styles.stopButtonAlt}
            >
              {t('stopSlow') || 'Stop (Slow)'}
            </Button>
          </div>
        </div>

        {/* Footer inmediatamente después del último contenedor */}
        <div className={styles.footer}>Desarrollado por Mario Padilla</div>
      </div>
    </div>
  );
}

export default App;
