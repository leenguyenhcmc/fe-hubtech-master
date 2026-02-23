import { Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { CheckOutlineIcon } from '@src/components/Icons';

import { IconWrapper, Wrapper } from './styles';

type ProductSelectedProps = {
  icon: React.ReactNode;
  title: string;
  selected: boolean;
};

const ObjectSelectItem = ({ icon, title, selected }: ProductSelectedProps) => {
  const router = useRouter();

  return (
    <Wrapper selected={selected}>
      <IconWrapper>{icon}</IconWrapper>
      <Text size="xxs" weight="bold" color="secondary" styles={{ display: 'block', textAlign: 'center' }}>
        {title}
      </Text>
      <div className="tick">
        <CheckOutlineIcon color="#fff" width="12" />
      </div>
    </Wrapper>
  );
};

export default ObjectSelectItem;
