import { Text, Space } from 'farmhub-ui-core';
import React from 'react';

import { Wrapper } from './style';

export interface RequirementType {
  title: string;
  requirements: string[];
}

function Requirement({ title, requirements }: RequirementType): JSX.Element {
  return (
    <Wrapper>
      <Text size="md" color="dart" styles={{ fontWeight: '700 !important' }} lineHeight="22px">
        {title}
      </Text>
      <Space height={24} />
      <ul style={{ paddingLeft: '36px' }}>
        {requirements.map((item: string, index: number) => (
          <li>
            <Text>{item}</Text>
          </li>
        ))}
      </ul>
    </Wrapper>
  );
}
export default Requirement;
