/* eslint-disable import/no-cycle */
import { Column, Row, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import * as React from 'react';

import { NextOutlineIcon } from '@src/components/Icons';
import { theme } from '@src/styled';

import { BenefitCardWrapper, IconWrapper } from './styles';

function GridGuideItem({ data }: { data: any }): JSX.Element {
  const router = useRouter();
  const handleRedirectGuide = () => {
    router.push(`/huong-dan/${data.id}`, undefined, { shallow: true });
  };
  return (
    <BenefitCardWrapper onClick={handleRedirectGuide}>
      <div className="benefit-card-bg" />
      <Column alignItems="flex-start" styles={{ gap: 4, position: 'inherit' }}>
        <IconWrapper>{data?.icon}</IconWrapper>
        <Text weight="bold" color="dark" className="benefit-card-text" lineNumber={1}>
          {data?.title}
        </Text>
        <Text size="xxs" weight="medium" color="secondary" className="benefit-card-text" lineNumber={3}>
          {data?.description}
        </Text>
        <Row styles={{ gap: 6, marginTop: 6 }}>
          <Text weight="bold" color="main">
            {data.detail}
          </Text>
          <NextOutlineIcon width="18px" color={theme.colors.primary.main} />
        </Row>
      </Column>
    </BenefitCardWrapper>
  );
}

export default GridGuideItem;
