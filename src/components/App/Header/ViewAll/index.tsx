import { Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { Wrapper } from './styles';

const ViewAll = () => {
  const router = useRouter();
  const { locale = 'vi' } = router;
  return (
    <Wrapper onClick={() => router.push('/san-pham', undefined, { locale })}>
      <Text color="main" weight="extraBold" styles={{ fontSize: '13px !important' }}>
        Tất cả sản phẩm
      </Text>
    </Wrapper>
  );
};

export default ViewAll;
