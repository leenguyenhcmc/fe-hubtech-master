/* eslint-disable import/no-cycle */
import { Row, Col } from 'antd';
import { Column, Text, Space } from 'farmhub-ui-core';
import * as React from 'react';

import { theme } from '@src/styled';

import { PolicyInterface } from '../../../../data/policy/policyData';
import { BenefitCardWrapper, IconWrapper } from './styles';

function ListPolicy({ data }: { data: PolicyInterface }): JSX.Element {
  return (
    <BenefitCardWrapper>
      <Row gutter={[12, 12]}>
        <Col xs={24} md={12} lg={6}>
          <div className="icon">
            <IconWrapper>{data?.icon}</IconWrapper>
          </div>
        </Col>
        <Col xs={24} md={12} lg={18}>
          <Column
            className="content"
            styles={{ paddingRight: '18px' }}
            justifyContent="center"
            style={{ height: '100%' }}
          >
            <Text
              className="benefit-card-text"
              size="sm"
              styles={{ fontWeight: '700 !important', color: theme.colors.primary.dark }}
            >
              {data?.title}
            </Text>
            <Space height={6} />
            <Text className="benefit-card-text" lineHeight="22px" weight="bold">
              {data?.description}
            </Text>
          </Column>
        </Col>
      </Row>
    </BenefitCardWrapper>
  );
}

export default ListPolicy;
