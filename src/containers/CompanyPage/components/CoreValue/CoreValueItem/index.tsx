import { Text, Column, Space } from 'farmhub-ui-core';
import React from 'react';

import { CoreValueInterface } from './interfaces';
import { Wrapper, Content } from './style';

type CoreValueItemProps = {
  data: CoreValueInterface;
};

const CoreValueItem = ({ data }: CoreValueItemProps) => (
  <Wrapper isNew={false}>
    <Content>
      <Column alignItems="center">
        {data.icon}
        <Space height={6} />
        <Text size="sm" color="dart" styles={{ fontWeight: '700 !important' }} lineHeight="22px">
          {data.title}
        </Text>
        <Space height={6} />
        <Text weight="medium" color="secondary" lineHeight="24px" lineNumber={3} styles={{ textAlign: 'center' }}>
          {data.description}
        </Text>
      </Column>
    </Content>
  </Wrapper>
);
export default CoreValueItem;
