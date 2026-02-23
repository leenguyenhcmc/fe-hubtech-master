import { Column, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { IconWrapper, Wrapper } from './styles';

type ProductSelectedProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  hoverBackground: string;
};

const ProductSelected = ({ icon, title, description, color, hoverBackground }: ProductSelectedProps) => {
  const router = useRouter();

  return (
    <Wrapper iconColor={color} hoverBackground={hoverBackground}>
      <IconWrapper background={color}>{icon}</IconWrapper>

      <Column styles={{ gap: 2 }}>
        <Text size="xs" weight="extraBold" color="primary">
          {title}
        </Text>
        <Text size="xxs" color="secondary" weight="bold">
          {description}
        </Text>
      </Column>
    </Wrapper>
  );
};

export default ProductSelected;
