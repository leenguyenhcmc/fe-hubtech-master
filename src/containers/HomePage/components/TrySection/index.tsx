/* eslint-disable react/jsx-no-undef */
import { Col, Row } from 'antd';
import classNames from 'classnames';
import { Button, Column, Row as CRow, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { buttonData } from '@src/data';

import { Wrapper, Image } from './styles';

type TrySectionProps = {
  data: any;
};

const TrySection = ({ data }: TrySectionProps) => {
  const router = useRouter();
  const { locale = 'vi' } = router;

  return (
    <Wrapper>
      <div className={classNames('u-section')}>
        <Row gutter={[18, 18]} justify="center">
          <Col lg={12}>
            <Column width="100%" alignItems="flex-start" styles={{ gap: 18 }}>
              <Column width="100%" alignItems="flex-start">
                <Text weight="extraBold" className={classNames('u-title')}>
                  {data?.title}
                </Text>
                <Text>{data.description}</Text>
              </Column>
              <CRow justifyContent="center" styles={{ gap: 12 }}>
                <Button width="160px" height="42px">
                  {buttonData[locale].registerNow}
                </Button>
                <Button width="160px" height="42px" ghost>
                  {buttonData[locale].demo}
                </Button>
              </CRow>
            </Column>
          </Col>
          <Col lg={12}>
            <Image src="https://public-asset-cdn.hubtech.asia/website/hubtech/banner/support_1200_900.png" />
          </Col>
        </Row>
      </div>
    </Wrapper>
  );
};

export default TrySection;
