import React from 'react';

import { CustomerColorIcon, FarmerColorIcon, StoreColorIcon, SupportColorIcon } from '@src/components/Icons';

import { IconWrapper, Wrapper } from './styles';

type ObjectTypeProps = {
  background: string;
  label: React.ReactNode;
  type?: 'supplier' | 'store' | 'customer' | 'support';
};

const ObjectType = ({ background, label, type = 'support' }: ObjectTypeProps) => {
  const renderIcon = {
    supplier: <FarmerColorIcon width="32px" height="32px" />,
    store: <StoreColorIcon width="32px" height="32px" />,
    customer: <CustomerColorIcon width="32px" height="32px" />,
    support: <SupportColorIcon width="32px" height="32px" />,
  };

  return (
    <Wrapper>
      <IconWrapper background={background}>{renderIcon[type]}</IconWrapper>
      {label}
    </Wrapper>
  );
};

export default ObjectType;
