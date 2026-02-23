import { Button, Column, Row, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { Wrapper, Image } from './styles';

const BenefitItem = () => {
  const router = useRouter();

  const handleRedirectContact = () => {
    router.push('/tu-van');
  };

  return (
    <Wrapper>
      <Column width="100%" styles={{ gap: 18 }} alignItems="center">
        <Image src="https://sobanhang.com/wp-content/uploads/2023/10/Image-9.png" />
        <Column alignItems="center" styles={{ gap: 6 }}>
          <Text weight="medium" color="dark" styles={{ textAlign: 'center' }}>
            Tăng giá trị sản phẩm
          </Text>
          <Text size="md" weight="extraBold" color="main" styles={{ textAlign: 'center' }}>
            10 - 20%
          </Text>
        </Column>
      </Column>
    </Wrapper>
  );
};

export default BenefitItem;
