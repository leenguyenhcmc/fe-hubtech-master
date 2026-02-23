/* eslint-disable react/jsx-no-undef */
import { Col, Row } from 'antd';
import classNames from 'classnames';
import { Column, Space, Text } from 'farmhub-ui-core';
import React from 'react';

import BenefitItem from './BenefitItem';
import { Wrapper } from './styles';

const BenefitSection = () => (
  <Wrapper>
    <div className={classNames('u-section')} style={{ position: 'relative', zIndex: 2 }}>
      <Column width="100%" alignItems="center" styles={{ gap: 12 }}>
        <Text weight="extraBold" className={classNames('u-title')}>
          Lợi ích ấn tượng
        </Text>
        <Text weight="medium" color="secondary" styles={{ textAlign: 'center' }}>
          Giải pháp toàn diện cho ngành Nông nghiệp, tăng hiệu quả trong hoạt động sản xuất và kinh doanh
        </Text>
      </Column>
      <Space height={36} />
      <Row gutter={[18, 18]} justify="center">
        {[0, 0, 0, 0].map((item: any) => (
          <Col xs={12} lg={6}>
            <BenefitItem />
          </Col>
        ))}
      </Row>
    </div>
  </Wrapper>
);

export default BenefitSection;
