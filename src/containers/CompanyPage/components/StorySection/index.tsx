import { Col, Row } from 'antd';
import { Text, Column } from 'farmhub-ui-core';
import React from 'react';

import { BackgroundImage, Wrapper } from './styles';

type StoryProps = {
  data: any;
};

const Story = ({ data }: StoryProps) => (
  <Wrapper>
    <div className="u-content">
      <Row gutter={[48, 48]}>
        <Col xs={24} lg={11}>
          <Column justifyContent="center" styles={{ height: '100%', gap: 12 }}>
            <Column styles={{ gap: 6 }}>
              <Text color="main" weight="extraBold">
                {data.label}
              </Text>
              <Text size="lg" weight="extraBold" color="primary" className="u-title">
                {data.title}
              </Text>
            </Column>

            <Text color="secondary" lineHeight="26px" weight="medium">
              {data.description}
            </Text>
          </Column>
        </Col>
        <Col xs={24} lg={13}>
          <BackgroundImage>
            <img src={data.image} alt="mission" />
          </BackgroundImage>
        </Col>
      </Row>
    </div>
  </Wrapper>
);

export default Story;
