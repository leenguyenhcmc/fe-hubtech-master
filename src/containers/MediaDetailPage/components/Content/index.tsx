import classNames from 'classnames';
import { Space, Column } from 'farmhub-ui-core';
import React from 'react';

import Requirement from '../Requirement';
import { Wrapper } from './style';

export interface CardDataType {
  title: string;
}

function Content({ data }: { data: any }): JSX.Element {
  return (
    <Wrapper className={classNames('u-padding-horizontal', 'u-content')}>
      <Column>
        {data.content?.map((item: any) => (
          <>
            <Space height={36} />
            <Requirement title={item.label!} requirements={item.requires!} />
          </>
        ))}
      </Column>
    </Wrapper>
  );
}
export default Content;
