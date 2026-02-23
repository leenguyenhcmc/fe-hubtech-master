import { Col, Divider, Row } from 'antd';
import { Text, Row as CRow, Column, Button } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { useAppSelector } from '@src/app';
import { CheckFilledIcon, NextOutlineIcon } from '@src/components/Icons';
import { buttonData } from '@src/data';
import { labelData } from '@src/data/app/label';
import { Animation } from '@src/hoc';
import { selectAppDevice } from '@src/slice';
import { theme } from '@src/styled';
import { DEVICES } from '@src/utils';

import { Content, Image, Wrapper } from './styles';

type TargetCustomerItemProps = {
  data: any;
  background: string;
};

const TargetCustomerItem = ({ data, background }: TargetCustomerItemProps) => {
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
    <Wrapper background={background}>
      <Row gutter={[18, 18]} align="middle">
        <Col lg={12}>
          <Animation>
            <Image src={data.image} />
          </Animation>
        </Col>
        <Col lg={12}>
          <Content>
            <Column styles={{ gap: 8 }}>
              <Text size="md" weight="extraBold" color="dark">
                {data.title}
              </Text>
              <Text weight="medium" size="xs" color="secondary" lineHeight="26px">
                {data.description}
              </Text>
            </Column>

            <Row gutter={[18, 18]}>
              {data.items.map((item: any) => (
                <Col xs={24} lg={12}>
                  <CRow styles={{ gap: 8 }}>
                    {/* <IconWrapper>{item?.icon}</IconWrapper> */}
                    <CheckFilledIcon width="18px" height="18px" color={theme.colors.primary.main} />
                    <Text weight="medium">{item?.label}</Text>
                  </CRow>
                </Col>
              ))}
            </Row>
            <Divider style={{ margin: '6px 0px', background: 'none', borderTop: '1px dashed #D9D9D9' }} />
            <Column width="100%" styles={{ gap: 12 }}>
              <Text size="xxs" color="secondary">
                {labelData[locale].labelRegisterNow}
              </Text>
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
          </Content>
        </Col>
      </Row>
    </Wrapper>
  );
};

export default TargetCustomerItem;
