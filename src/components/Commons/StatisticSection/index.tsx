import { Row as CRow, Col } from 'antd';
import classNames from 'classnames';
import { Column, Row, Text } from 'farmhub-ui-core';
import React from 'react';

import { StatisticInterface } from './interfaces';
import { Circle, CircleBorder, Wrapper, Image } from './styles';

type StatisticSectionProps = {
  data: StatisticInterface;
};

const StatisticSection = ({ data }: StatisticSectionProps) => (
  <Wrapper className={classNames('u-padding-horizontal', 'u-content')}>
    <Row justifyContent="center">
      <CircleBorder>
        <Circle>
          <Text size="md" color="white" weight="bold" styles={{ fontWeight: '700 !important' }}>
            {data.titleCircle}
          </Text>
          <Text size="xxs" color="white" styles={{ textTransform: 'uppercase' }}>
            {data.descriptionCircle}
          </Text>
        </Circle>
      </CircleBorder>
    </Row>
    <CRow gutter={[12, 12]} align="middle">
      <Col xs={24} md={9}>
        <CRow gutter={[0, 36]}>
          {data.avatars.slice(0, Math.floor(data.avatars.length / 2)).map((item: string) => (
            <Col span={8}>
              <Image src={item} />
            </Col>
          ))}
        </CRow>
      </Col>
      <Col xs={24} md={6}>
        <Column alignItems="center" styles={{ padding: '12px 18px' }}>
          <Text size="lg" weight="bold" styles={{ fontWeight: '700 !important' }}>
            {data.title}
          </Text>
          <Text color="secondary" styles={{ display: 'block', textAlign: 'center' }}>
            {data.description}
          </Text>
        </Column>
      </Col>
      <Col xs={24} md={9}>
        <CRow gutter={[0, 36]}>
          {data.avatars.slice(Math.floor(data.avatars.length / 2)).map((item: string) => (
            <Col span={8}>
              <Image src={item} />
            </Col>
          ))}
        </CRow>
      </Col>
    </CRow>
  </Wrapper>
);

export default StatisticSection;
