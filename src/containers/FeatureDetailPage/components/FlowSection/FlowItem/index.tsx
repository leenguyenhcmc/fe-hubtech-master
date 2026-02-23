import { Button, Column, Row, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { useAppSelector } from '@src/app';
import { QRCodeFilledIcon } from '@src/components/Icons';
import { selectAppDevice } from '@src/slice';

import { Wrapper } from './styles';

type FlowItemProps = {
  data: any;
  arrow: string;
  color: string;
  isLastChild: boolean;
};

const FlowItem = ({ data, color, arrow, isLastChild }: FlowItemProps) => {
  const router = useRouter();

  const handleRedirectContact = () => {
    router.push('/tu-van');
  };

  return (
    <Wrapper arrow={arrow} color={color} isLastChild={isLastChild}>
      <Column width="100%" styles={{ height: '100%', gap: 6 }} alignItems="center" justifyContent="center">
        {data.icon}
        <Column alignItems="center" styles={{ gap: 6 }}>
          <Text size="xxs" weight="bold" color="primary" styles={{ textAlign: 'center' }}>
            {data.label}
          </Text>
        </Column>
      </Column>
    </Wrapper>
  );
};

export default FlowItem;
