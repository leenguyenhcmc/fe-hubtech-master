import { Row, Space, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { useAppSelector } from '@src/app';
import { selectAppDevice } from '@src/slice';
import { DEVICES } from '@src/utils';

import { IconWrapper, Wrapper } from './styles';

interface ValueItemProps {
  data: any;
}

const PackageItem = ({ data }: ValueItemProps) => {
  const router = useRouter();
  const appDevice = useAppSelector(selectAppDevice);

  const handleRedirect = () => {
    if (data.route == 'https://hoptacxaso.asia/') {
      window.open('https://hoptacxaso.asia/', appDevice.device == DEVICES.DESKTOP ? '_blank' : '_self');
    } else {
      router.push(data.route);
    }
  };

  return (
    <Wrapper onClick={handleRedirect}>
      <div style={{ width: '100%', position: 'relative', zIndex: 2 }}>
        <Row justifyContent="center">
          <IconWrapper color={data?.color} className="icon-wrapper">
            {data?.icon}
          </IconWrapper>
        </Row>
        <Space height={12} />
        <Row justifyContent="center">
          <Text weight="medium" style={{ textAlign: 'center', width: '100%' }} color="dark">
            {data?.title}
          </Text>
        </Row>
      </div>
    </Wrapper>
  );
};
export default PackageItem;
