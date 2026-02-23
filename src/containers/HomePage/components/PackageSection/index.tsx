/* eslint-disable react/jsx-no-undef */
import { Col, Row } from 'antd';
import classNames from 'classnames';
import { Column, Space, Text } from 'farmhub-ui-core';
import React from 'react';

import { Animation } from '@src/hoc';

import PackageItem from './PackageItem';
import { Wrapper } from './styles';

type PackageSectionProps = {
  data: any;
};

const PackageSection = ({ data }: PackageSectionProps) => (
  <Wrapper className={classNames('u-section')}>
    <Column width="100%" alignItems="center">
      <Text weight="extraBold" className={classNames('u-title')} styles={{ textAlign: 'center' }}>
        {data?.title}
      </Text>
    </Column>
    <Space height={36} />
    <Row gutter={[18, 18]} justify="center">
      {data.items.map((item: any, index: any) => (
        <Col xs={12} lg={3}>
          <Animation delay={50 * index}>
            <PackageItem data={item} />
          </Animation>
        </Col>
      ))}
    </Row>
  </Wrapper>
);

export default PackageSection;
