import { Col, Row } from 'antd';
import { Text, Row as CRow } from 'farmhub-ui-core';
import React from 'react';

import { CheckFilledIcon } from '@src/components/Icons';
import { theme } from '@src/styled';

import { Wrapper } from './styles';

type SectionServicesProps = {
  data: string[];
};

const SectionServices = ({ data }: SectionServicesProps) => (
  <Wrapper>
    <Row
      gutter={[
        { xs: 8, md: 14 },
        { xs: 8, md: 14 },
      ]}
    >
      {data.map((item: string) => (
        <Col xs={12} md={12}>
          <CRow styles={{ gap: 10 }}>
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

export default SectionServices;
