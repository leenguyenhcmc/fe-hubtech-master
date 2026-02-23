import { Column, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { IconWrapper, Wrapper } from './styles';

type RedirectItemProps = {
  icon: React.ReactNode;
  title: string;
  description?: string;
  color: string;
  hoverBackground: string;
  route: string;
};

const RedirectItem = ({ icon, title, description, color, hoverBackground, route }: RedirectItemProps) => {
  const router = useRouter();

  return (
    <Wrapper
      iconColor={color}
      hoverBackground={hoverBackground}
      onClick={() => {
        window.open(route);
      }}
    >
      <IconWrapper iconColor={color}>{icon}</IconWrapper>

      <Column styles={{ gap: 0 }}>
        <Text weight="extraBold" color="primary" styles={{ fontSize: '13px !important' }}>
          {title}
        </Text>
        {/* {description && (
          <Text size="xxs" color="secondary">
            {description}
          </Text>
        )} */}
      </Column>
    </Wrapper>
  );
};
export default RedirectItem;
