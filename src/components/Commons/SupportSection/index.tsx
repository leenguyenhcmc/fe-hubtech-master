import { Row, Col, Divider } from 'antd';
import classNames from 'classnames';
import { Button, Column, Text, Row as CRow } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { useAppSelector } from '@src/app';
import { NextOutlineIcon } from '@src/components/Icons';
import { buttonData } from '@src/data';
import { supportData } from '@src/data/app';
import { selectAppDevice } from '@src/slice';
import { DEVICES } from '@src/utils';

import Services from './Services';
import { Title, Wrapper, WrapperImg } from './styles';

const SupportSection = () => {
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
    <Wrapper id="information-section" className={classNames('u-content')}>
      <Row
        gutter={[
          { xs: 24, sm: 24, lg: 48 },
          { xs: 24, sm: 24, lg: 48 },
        ]}
      >
        <Col xs={24} lg={12}>
          <Column styles={{ maxWidth: '480px', height: '100%', gap: 18 }} justifyContent="center">
            <Title>
              {supportData[locale].title[0]}{' '}
              <Title style={{ display: 'inline-block' }}>{supportData[locale].title[1]}</Title>
            </Title>
            <Text weight="medium" color="secondary">
              {supportData[locale].description}
            </Text>
            <Services data={supportData[locale].services} />
            <Divider style={{ margin: '6px 0px', background: 'none', borderTop: '1px dashed #D9D9D9' }} />
            <CRow styles={{ gap: 12 }}>
              <Button width="160px" className="main-btn" onClick={handleRedirect}>
                <CRow style={{ gap: 6 }} justifyContent="center">
                  {buttonData[locale].registerNow} <NextOutlineIcon width="18px" color="#FFFFFF" />
                </CRow>
              </Button>
              <Button width="160px" className="main-btn" ghost onClick={handleRedirectDemo}>
                {buttonData[locale].demo}
              </Button>
            </CRow>
          </Column>
        </Col>
        <Col xs={24} lg={12}>
          <WrapperImg>
            <img
              src="https://public-asset-cdn.hubtech.asia/website/hubtech/feature/banner_contact_1024_1024.webp"
              alt="information"
            />
          </WrapperImg>
        </Col>
      </Row>
    </Wrapper>
  );
};

export default SupportSection;
