/* eslint-disable react/jsx-no-undef */
import { Col, Divider, Row } from 'antd';
import classNames from 'classnames';
import { Column, Space, Text } from 'farmhub-ui-core';
import React from 'react';

import FeedbackCollapse from './FeedbackCollapse';
import FeedbackSlide from './FeedbackSlide';
import { CollapseWrapper, SlideWrapper, Wrapper } from './styles';

type FeedbackSectionProps = {
  data: any;
};

const FeedbackSection = ({ data }: FeedbackSectionProps) => (
  <Wrapper>
    <div className={classNames('u-section')} style={{ position: 'relative', zIndex: 2 }}>
      <Column width="100%" alignItems="center">
        <Column width="100%" alignItems="center" styles={{ maxWidth: '720px', gap: 12 }}>
          <Text weight="extraBold" className={classNames('u-title')}>
            {data.title}
          </Text>
          <Text weight="medium" color="secondary" styles={{ textAlign: 'center' }}>
            {data.description}
          </Text>
        </Column>
      </Column>

      <Space height={36} />

      <CollapseWrapper>
        <FeedbackCollapse data={data.items} />
      </CollapseWrapper>
      <SlideWrapper>
        <FeedbackSlide data={data.items} />
      </SlideWrapper>

      {/* <Divider />
      <Column width="100%" alignItems="center">
        <Column width="100%" alignItems="center" styles={{ maxWidth: '720px', gap: 12 }}>
          <Text weight="extraBold" size="xl">
            Báo chí nói về HUB
          </Text>
        </Column>
      </Column> */}
    </div>
  </Wrapper>
);

export default FeedbackSection;
