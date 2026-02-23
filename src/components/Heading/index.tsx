import classNames from 'classnames';
import React from 'react';

import { Wrapper } from './styles';

interface Props {
  title: string;
  description?: string;
  type?: 'light' | 'default';
}

function Heading({ title, description, type = 'default' }: Props) {
  return (
    <Wrapper className={classNames(type)}>
      <h1 className="title u-h2">{title}</h1>
      <div className="description u-md-text">{description}</div>
    </Wrapper>
  );
}

export default Heading;
