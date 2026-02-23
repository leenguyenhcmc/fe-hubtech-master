import { Column, Space, Text } from 'farmhub-ui-core';
import React from 'react';

import { ImageWrapper, Wrapper } from './styles';

type EmployeeItemProps = {
  data: any;
};

const EmployeeItem = ({ data }: EmployeeItemProps) => (
  <Wrapper>
    <Column alignItems="center" styles={{ width: '100%', flexShrink: 0 }}>
      <ImageWrapper>
        <img src={data?.image} alt="V-K-ng-Ki-t" />
      </ImageWrapper>
      <Space height={24} />
      <Text size="sm" weight="bold" color="dark">
        {data?.name}
      </Text>
      <Space height={2} />
      <Text>{data?.position}</Text>
    </Column>
  </Wrapper>
);

export default EmployeeItem;
