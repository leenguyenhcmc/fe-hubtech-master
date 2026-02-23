import { Button, Column, Row } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { useAppSelector } from '@src/app';
import { NextOutlineIcon } from '@src/components/Icons';
import { buttonData } from '@src/data';
import { selectAppDevice } from '@src/slice';
import { DEVICES } from '@src/utils';

const BannerActions = () => {
  const router = useRouter();
  const { locale = 'vi' } = router;
  const appDevice = useAppSelector(selectAppDevice);

  const handleRedirect = () => {
    window.open('https://hoptacxaso.asia/register', appDevice.device == DEVICES.DESKTOP ? '_blank' : '_self');
  };

  const handleRedirectDemo = () => {
    router.push('/tao-lich-demo');
  };

  return (
    <>
      <Column width="100%" styles={{ gap: 24 }} alignItems="center">
        <Row justifyContent="center" styles={{ gap: 12 }}>
          <Button width="160px" className="main-btn" onClick={handleRedirect}>
            <Row style={{ gap: 6 }} justifyContent="center">
              {buttonData[locale].registerNow} <NextOutlineIcon width="18px" color="#FFFFFF" />
            </Row>
          </Button>
          <Button width="160px" className="main-btn" ghost onClick={handleRedirectDemo}>
            {buttonData[locale].now}
          </Button>
        </Row>
      </Column>
    </>
  );
};

export default BannerActions;
