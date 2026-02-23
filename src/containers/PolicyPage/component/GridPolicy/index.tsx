/* eslint-disable import/no-cycle */
import { Column, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import * as React from 'react';

import { PolicyInterface } from '../../../../data/policy/policyData';
import { BenefitCardWrapper, IconWrapper } from './styles';

function GridPolicy({ data }: { data: PolicyInterface }): JSX.Element {
  const router = useRouter();
  const handlePolicy = () => {
    router.push(`/chinh-sach/${data.id}`);
  };
  return (
    <BenefitCardWrapper onClick={handlePolicy}>
      <div className="benefit-card-bg" />
      <Column alignItems="center" styles={{ gap: 12, position: 'inherit' }}>
        <IconWrapper>{data?.icon}</IconWrapper>
        <Column alignItems="center" styles={{ gap: 6, position: 'inherit' }}>
          <Text
            className="benefit-card-text"
            size="sm"
            styles={{ textAlign: 'center', fontWeight: '700 !important' }}
            lineNumber={1}
          >
            {data?.title}
          </Text>
          <Text weight="medium" className="benefit-card-text" styles={{ textAlign: 'center' }} lineNumber={3}>
            {data?.description}
          </Text>
        </Column>
      </Column>
    </BenefitCardWrapper>
  );
}

export default GridPolicy;
