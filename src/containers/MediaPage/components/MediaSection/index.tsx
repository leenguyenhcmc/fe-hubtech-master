import { Col } from 'antd';
import classNames from 'classnames';
import { Column, Text, Space } from 'farmhub-ui-core';
import React from 'react';

import GalleryCard from '@src/components/Card/GalleryCard';

import { Wrapper, CRow } from './style';

export interface CardDataType {
  data: any;
}

function MediaSection({ data }: any): JSX.Element {
  return (
    <Wrapper className={classNames('u-padding-horizontal', 'u-content')}>
      <Column alignItems="center">
        <Text color="main" weight="bold">
          {data.label}
        </Text>
        <Text
          size="lg"
          weight="extraBold"
          color="primary"
          styles={{ display: 'block', textAlign: 'center' }}
          className="u-title"
        >
          {data.title}
        </Text>
        <Space height={36} />
        <CRow gutter={[24, 24]}>
          {data.items?.map((item: any) => (
            <Col xs={24} sm={12} md={8}>
              <GalleryCard key={item.title} data={item} />
            </Col>
          ))}
        </CRow>
      </Column>
    </Wrapper>
  );
}
export default MediaSection;
