import { Space } from 'farmhub-ui-core';
import * as React from 'react';

import { Wrapper, Title, Description } from './styles';

interface IntroduceProps {
  url: string;
  title: string;
  description?: string;
}

function Introduce({ url, title, description }: IntroduceProps): JSX.Element {
  return (
    <Wrapper urlImage={url}>
      <div className="content">
        <Title size="xl" weight="bold" lineHeight="52px" styles={{ fontWeight: '700 !important' }}>
          {title}
        </Title>
        <Space height={12} />
        {description && <Description size="sm">{description}</Description>}
      </div>
    </Wrapper>
  );
}

export default Introduce;
