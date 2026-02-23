import { Col, Row } from 'antd';
import classNames from 'classnames';
import { Column, Space, Text } from 'farmhub-ui-core';
import React from 'react';

import { Wrapper } from './styles';

type NewFeatureProps = {
  data: any;
};

const NewFeature = ({ data }: NewFeatureProps) => (
  <>
    <Wrapper className={classNames('u-content')}>
      <Space height={64} />
      <Row justify="center">
        <Col xs={24} lg={16}>
          <Column styles={{ gap: 12 }} alignItems="center">
            <Text
              className="u-heading"
              size="lg"
              weight="extraBold"
              color="primary"
              styles={{ display: 'block', textAlign: 'center' }}
            >
              Tính năng sắp tới sẽ ra mắt
            </Text>
            <Text lineHeight="26px" color="secondary" style={{ display: 'block', textAlign: 'center' }}>
              Cung cấp các gói giải pháp dành cho các đối tượng: Nông dân, cửa hàng, chuỗi cửa hàng, cộng tác viên,
              doanh nghiệp thực phẩm, trung tâm vì cộng đồng, công ty khởi nghiệp.
            </Text>
          </Column>
        </Col>
      </Row>
      <Space height={36} />
    </Wrapper>
  </>
);

export default NewFeature;
