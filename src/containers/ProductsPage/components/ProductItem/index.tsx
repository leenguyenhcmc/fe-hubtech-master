import { Button, ButtonType, Column, Space, Text } from 'farmhub-ui-core';
import React from 'react';

import { useAppDispatch, useAppSelector } from '@src/app';
import { openContactModal, selectAccount } from '@src/slice';

import { IconWrapper, Wrapper } from './styles';

type ChildMenuItemProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  hoverBackground: string;
};

const ProductItem = ({ icon, title, description, color, hoverBackground }: ChildMenuItemProps) => {
  const dispatch = useAppDispatch();
  const account = useAppSelector(selectAccount);

  const handleClick = () => {
    if (account?.user?.domain) {
      if (window) {
        window.open(`${account?.user?.domain ?? ''}/admin`);
      }
    } else {
      dispatch(openContactModal({ data: '' }));
    }
  };

  return (
    <Wrapper iconColor={color} hoverBackground={hoverBackground}>
      <IconWrapper background={color}>{icon}</IconWrapper>

      <Column styles={{ gap: 4 }}>
        <Text size="sm" weight="extraBold" color="primary">
          {title}
        </Text>
        <Text color="secondary">{description}</Text>
        <Space height={6} />

        <Button
          height="32px"
          ghost
          type={ButtonType.Primary}
          onClick={handleClick}
          styles={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <Text size="xxs" color="main" weight="extraBold" lineHeight="18px">
            BẮT ĐẦU NGAY
          </Text>
        </Button>
      </Column>
    </Wrapper>
  );
};

export default ProductItem;
