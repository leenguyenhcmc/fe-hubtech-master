/* eslint-disable react/jsx-no-undef */

import classNames from 'classnames';
import { Column, Space, Text, Row } from 'farmhub-ui-core';
import React from 'react';

import { SlideShow } from '@src/components';

import DeviceItem from './DeviceItem';
import { Wrapper } from './styles';

type DeviceSectionProps = {
  data: any;
};

const DeviceSection = ({ data }: DeviceSectionProps) => (
  <Wrapper>
    <div className={classNames('u-section')} style={{ position: 'relative', zIndex: 2 }}>
      <Column width="100%" alignItems="center" styles={{ gap: 12 }}>
        <Text weight="extraBold" className={classNames('u-title')}>
          Công cụ hỗ trợ bán hàng
        </Text>
        <Text styles={{ textAlign: 'center' }}>
          HUB giúp bạn tối ưu chi phí vận hành và quản trị hiệu quả từ hạt giống đến bàn ăn
        </Text>
      </Column>
      <Space height={36} />
      <SlideShow spacing={0}>
        <Row width="100%">
          {data.map((item: any) => (
            <Row className="u-item" styles={{ flexShrink: 0 }}>
              <DeviceItem data={item} />
            </Row>
          ))}
        </Row>
      </SlideShow>
    </div>
  </Wrapper>
);

export default DeviceSection;
