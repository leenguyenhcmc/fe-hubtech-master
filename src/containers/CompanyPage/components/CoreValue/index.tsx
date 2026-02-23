import { Col, Row } from 'antd';
import { Column, Text } from 'farmhub-ui-core';
import React from 'react';

import CoreValueItem from './CoreValueItem';
import { Wrapper } from './styles';

type CoreValueProps = {
  data: any;
};

function CoreValue({ data }: CoreValueProps) {
  return (
    <Wrapper>
      <div className="inner u-padding-horizontal u-content">
        <Column alignItems="center" styles={{ gap: 48 }}>
          <Column alignItems="center" styles={{ gap: 6 }}>
            <Text color="main" weight="extraBold">
              {data.label}
            </Text>
            <Text className="u-title" size="lg" weight="extraBold" color="primary">
              {data.title}
            </Text>
          </Column>

          <div className="items-wrap">
            <Row gutter={[24, 24]}>
              {
                // eslint-disable-next-line react/no-array-index-key

                data.items.map((item: any) => (
                  // eslint-disable-next-line react/no-array-index-key

                  <Col xs={24} md={12} lg={8}>
                    <CoreValueItem data={item} />
                  </Col>
                ))
              }
            </Row>
          </div>
        </Column>
      </div>
    </Wrapper>
  );
}

export default CoreValue;
