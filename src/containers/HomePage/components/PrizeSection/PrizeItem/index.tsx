import { Column, Text } from 'farmhub-ui-core';
import React from 'react';

import { Wrapper, Image } from './styles';

type PrizeItemProps = {
  data: any;
  active: boolean;
};

const PrizeItem = ({ data, active }: PrizeItemProps) => (
  <Wrapper active={active}>
    <Image src={data.prizeImage} />
    <Column alignItems="center" styles={{ gap: 6 }}>
      <Text style={{ textAlign: 'center' }} color="white">
        {data.title}
      </Text>
      <Text size="sm" weight="extraBold" color="white" styles={{ textAlign: 'center', fontSize: '15px !important' }}>
        {data.competition}
      </Text>
    </Column>
  </Wrapper>
);

export default PrizeItem;
