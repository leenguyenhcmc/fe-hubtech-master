import { Column, Row, Text } from 'farmhub-ui-core';
import React from 'react';

import { QRCodeFilledIcon } from '@src/components/Icons';

import { IconWrapper, Wrapper, Image } from './styles';

type BenefitItemProps = {
  data: any;
  layout: 'VERTICAL' | 'HORIZONTAL';
};

const BenefitItem = ({ data, layout }: BenefitItemProps) => (
  <Wrapper>
    {layout == 'VERTICAL' ? (
      <Column styles={{ gap: 18 }}>
        <Column width="100%" styles={{ gap: 12 }}>
          <IconWrapper>{data.icon}</IconWrapper>
          <Column styles={{ gap: 4 }}>
            <Text weight="bold" size="sm">
              {data?.title}
            </Text>
            <Text weight="medium" color="secondary" styles={{ textAlign: 'justify' }}>
              {data?.description}
            </Text>
          </Column>
          {data?.action}
        </Column>
        {data?.image && <Image width="100%" src={data?.image} />}
      </Column>
    ) : (
      <Row width="100%" styles={{ gap: 18, flexWrap: 'nowrap' }} alignItems="flex-start">
        <Column className="benefit-item--content" width="60%" styles={{ gap: 12 }}>
          <IconWrapper>{data.icon}</IconWrapper>
          <Column styles={{ gap: 4 }}>
            <Text weight="bold" size="sm">
              {data?.title}
            </Text>
            <Text weight="medium" color="secondary" styles={{ textAlign: 'justify' }}>
              {data?.description}
            </Text>
          </Column>
          {data?.action}
        </Column>
        {data?.image && <Image width="40%" src={data?.image} style={{ height: 196 }} />}
      </Row>
    )}
  </Wrapper>
);

export default BenefitItem;
