import { Column, Row, Text } from 'farmhub-ui-core';
import React from 'react';

import { Wrapper } from './styles';

type TagItemProps = {
  title: React.ReactNode;
  type: 'DECREASE' | 'INCREASE';
};

const TagItem = ({ title, type }: TagItemProps) => (
  <Wrapper type={type}>
    <Row justifyContent="center">{title}</Row>
  </Wrapper>
);

export default TagItem;
