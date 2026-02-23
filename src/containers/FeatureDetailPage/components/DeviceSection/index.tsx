/* eslint-disable react/jsx-no-undef */

import classNames from 'classnames';
import { Column, Space, Text, Row } from 'farmhub-ui-core';
import React from 'react';

import { SlideShow } from '@src/components';
import { theme } from '@src/styled';

import DeviceItem from './DeviceItem';
import { Wrapper } from './styles';

type DeviceSectionProps = {
  data: any;
};

const DeviceSection = ({ data }: DeviceSectionProps) => (
  <Wrapper>
    <div className={classNames('u-section')} style={{ position: 'relative', zIndex: 2 }}>
      <Column width="100%" alignItems="center" styles={{ gap: 12 }}>
        <Column width="100%" alignItems="center" styles={{ maxWidth: '640px', gap: 12 }}>
          <Text
            color="white"
            weight="bold"
            textTransform="uppercase"
            styles={{ padding: '6px 18px', background: theme.colors.primary.main, borderRadius: '999px' }}
          >
            {data.label}
          </Text>
          <Text weight="extraBold" className={classNames('u-title')} styles={{ textAlign: 'center' }}>
            {data.title}
          </Text>
          {/* <Text styles={{ textAlign: 'center' }}>
            Hệ thống được tích hợp sẵn với các loại máy in tem, cân điện tử phổ biển trên thị trường, giúp bạn vận hành
            đơn hàng tiện lợi
          </Text> */}
        </Column>
      </Column>
      <Space height={36} />
      <SlideShow spacing={0} background="none">
        <Row width="100%">
          {data.items.map((item: any) => (
            <Row className="u-item" styles={{ flexShrink: 0, padding: '0px 6px' }}>
              <DeviceItem data={item} />
            </Row>
          ))}
        </Row>
      </SlideShow>
    </div>
  </Wrapper>
);

export default DeviceSection;
