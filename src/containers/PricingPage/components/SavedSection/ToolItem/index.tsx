import { Row, Space, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { useAppSelector } from '@src/app';
import { CheckFilledIcon } from '@src/components/Icons';
import { selectAppDevice } from '@src/slice';
import { theme } from '@src/styled';
import { DEVICES } from '@src/utils';

import { CheckWrapper, IconWrapper, Wrapper } from './styles';

interface ToolItemProps {
  data: any;
}

const ToolItem = ({ data }: ToolItemProps) => {
  const router = useRouter();
  const appDevice = useAppSelector(selectAppDevice);

  return (
    <Wrapper>
      <div style={{ width: '100%' }}>
        <Row justifyContent="center">
          <IconWrapper selected color={data?.color} className="icon-wrapper">
            {data?.icon}
          </IconWrapper>
        </Row>
      </div>
      <CheckWrapper>
        <CheckFilledIcon width="18px" height="18px" color={theme.colors.primary.main} />
      </CheckWrapper>
    </Wrapper>
  );
};
export default ToolItem;
