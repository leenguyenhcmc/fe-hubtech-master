import { Col, Row } from 'antd';
import { Row as CRow, Text } from 'farmhub-ui-core';
import React from 'react';

import { CheckFilledIcon } from '@src/components/Icons';
import { theme } from '@src/styled';

import { Wrapper } from './styles';

type ServicesProps = {
  data: any;
};

const Services = ({ data }: ServicesProps) => (
  <Wrapper>
    <Row gutter={[18, 18]}>
      {data.map((item: any) => (
        <Col xs={24} md={24}>
          <CRow styles={{ gap: 8 }}>
            <CheckFilledIcon width="20px" height="20px" color={theme.colors.success} />
            <Text weight="bold" color="primary">
              {item}
            </Text>
          </CRow>
        </Col>
      ))}
    </Row>
  </Wrapper>
);

export default Services;
