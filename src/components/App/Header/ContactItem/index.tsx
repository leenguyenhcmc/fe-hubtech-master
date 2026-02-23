import { Column, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { IconWrapper, Wrapper } from './styles';

type ContactItemProps = {
  icon: React.ReactNode;
  title: string;
  description?: string;
  color: string;
  hoverBackground: string;
};

const ContactItem = ({ icon, title, description, color, hoverBackground }: ContactItemProps) => {
  const router = useRouter();

  const handleRedirect = () => {
    router.push('/tu-van');
  };

  return (
    <Wrapper iconColor={color} hoverBackground={hoverBackground} onClick={handleRedirect}>
      <IconWrapper iconColor={color}>{icon}</IconWrapper>

      <Column styles={{ gap: 2 }}>
        <Text weight="bold" color="primary" styles={{ fontSize: '13px !important' }}>
          {title}
        </Text>
        {description && (
          <Text size="xxs" weight="medium" color="secondary">
            {description}
          </Text>
        )}
      </Column>
    </Wrapper>
  );
};
export default ContactItem;
