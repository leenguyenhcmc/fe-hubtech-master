/* eslint-disable react/no-array-index-key */
/* eslint-disable react/jsx-no-undef */
import classNames from 'classnames';
import { Column, Space, Text } from 'farmhub-ui-core';
import React from 'react';

import CarouselImage from './CarouselImage';
import { Wrapper } from './styles';

type SolutionSectionProps = {
  data: any;
  color: string;
};

const SolutionSection = ({ data, color }: SolutionSectionProps) => (
  <Wrapper background={color} color="red">
    <div className={classNames('u-section')}>
      <Column width="100%" alignItems="center" styles={{ gap: 12 }}>
        <Text size="sm">{data.title}</Text>
        <Text weight="extraBold" className={classNames('u-title')}>
          {data.description}
        </Text>
      </Column>
      <Space height={36} />
      <CarouselImage data={data?.items} />
    </div>
  </Wrapper>
);

export default SolutionSection;
