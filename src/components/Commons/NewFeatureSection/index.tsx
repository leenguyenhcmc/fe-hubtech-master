import { Text } from 'farmhub-ui-core';
import React from 'react';

import InformationSection from '../InformationSection';
import { SegmentedInterface } from '../Segmented/interfaces';
import { Label, Wrapper } from './styles';

type SolutionSectionProps = {
  data: SegmentedInterface;
  color: string;
  position?: 'left' | 'center' | 'right';
};

const NewFeatureSection = ({ data, color, position = 'left' }: SolutionSectionProps) => (
  <Wrapper>
    <InformationSection
      key={data.id}
      isPadding={false}
      color={color}
      position={position}
      title={data.content?.title ?? ''}
      description={data.content?.description ?? ''}
      image={data.content?.image ?? ''}
      video={data.content?.video}
      statistic={data.content?.statistic}
      visibleStatistic
      visibleAction={false}
      mode="dark"
    />
    <Label>
      <Text weight="extraBold" size="xxs" color="main">
        SẮP RA MẮT
      </Text>
    </Label>
  </Wrapper>
);

export default NewFeatureSection;
