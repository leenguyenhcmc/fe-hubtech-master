import { Button, Column, Row, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { useAppSelector } from '@src/app';
import { NextOutlineIcon } from '@src/components/Icons';
import { buttonData } from '@src/data';
import { selectAppDevice } from '@src/slice';
import { DEVICES } from '@src/utils';

import { Wrapper, Image } from './styles';

type DeviceItemProps = {
  data: any;
};

const DeviceItem = ({ data }: DeviceItemProps) => {
  const router = useRouter();
  const { locale = 'vi' } = router;
  const appDevice = useAppSelector(selectAppDevice);

  const handleRedirectContact = () => {
    router.push('/tu-van');
  };

  return (
    <Wrapper>
      <Column width="100%" styles={{ gap: 12 }} alignItems="center">
        <Image src={data.image} />
        <Column alignItems="center" styles={{ gap: 6 }}>
          <Text
            weight="medium"
            color="dark"
            styles={{ textAlign: 'center', height: appDevice.device == DEVICES.DESKTOP ? '24px' : '48px' }}
          >
            {data.name}
          </Text>
          <Text size="sm" weight="bold" color="price" styles={{ textAlign: 'center' }}>
            {data.price}
          </Text>
        </Column>
        <Button width="142px" height="42px" onClick={handleRedirectContact}>
          <Row justifyContent="center" styles={{ gap: 6 }}>
            <Text weight="bold" color="white">
              {buttonData[locale].buy}
            </Text>
            <NextOutlineIcon width="18px" color="#FFFFFF" />
          </Row>
        </Button>
      </Column>
    </Wrapper>
  );
};

export default DeviceItem;
