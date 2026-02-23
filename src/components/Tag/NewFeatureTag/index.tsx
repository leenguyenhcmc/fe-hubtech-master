import { Text } from 'farmhub-ui-core';
import React from 'react';

import { Wrapper } from './styles';

type NewFeatureTagProps = {
  text: string;
};

const NewFeatureTag = ({ text }: NewFeatureTagProps) => (
  <Wrapper>
    <Text
      size="tiny"
      color="white"
      weight="extraBold"
      styles={{ display: 'inline-block', transform: 'translate(0,-2px)' }}
    >
      {text}
    </Text>
  </Wrapper>
);

export default NewFeatureTag;
