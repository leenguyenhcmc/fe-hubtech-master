import { Col, Row } from 'antd';
import { Column, Row as CRow, Text } from 'farmhub-ui-core';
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
        { xs: 12, md: 18 },
        { xs: 12, md: 18 },
      ]}
    >
      {data.map((item: string) => (
        <Col xs={24} md={24}>
          <CRow styles={{ gap: 8 }} alignItems="flex-start">
            <CRow width="fit-content" styles={{ paddingTop: 1.5 }}>
              <CheckFilledIcon width="18px" height="18px" color={theme.colors.success} />
            </CRow>

            <Text weight="medium" color="primary">
              {item}
            </Text>
          </CRow>
        </Col>
      ))}
    </Row>
  </Wrapper>
);

export default SectionServices;
