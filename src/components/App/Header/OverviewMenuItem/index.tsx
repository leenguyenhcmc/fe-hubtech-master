import { Column, Text } from 'farmhub-ui-core';
import React from 'react';

import { IconWrapper, Wrapper } from './styles';

type OverviewMenuItemProps = {
  icon: React.ReactNode;
  title: string;
  description?: string;
  color: string;
  hoverBackground: string;
};

const OverviewMenuItem = ({ icon, title, description, color, hoverBackground }: OverviewMenuItemProps) => (
  <Wrapper iconColor={color} hoverBackground={hoverBackground}>
    <IconWrapper iconColor={color}>{icon}</IconWrapper>

    <Column styles={{ gap: 2 }}>
      <Text weight="bold" color="primary" styles={{ fontSize: '13px !important' }}>
        {title}
      </Text>
      {description && (
        <Text size="xxs" color="secondary">
          {description}
        </Text>
      )}
    </Column>
  </Wrapper>
);

export default OverviewMenuItem;
