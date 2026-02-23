import React from 'react';

import { Wrapper } from './styles';

export interface DescriptionItemProps {
  description: string;
}

function DescriptionItem({ description }: DescriptionItemProps) {
  return (
    <Wrapper>
      <div className="dot" />
      <div className="description">{description}</div>
    </Wrapper>
  );
}

export default DescriptionItem;
