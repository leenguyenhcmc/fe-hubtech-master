/* eslint-disable react/jsx-no-undef */
import classNames from 'classnames';
import { Column, Space, Text } from 'farmhub-ui-core';
import React from 'react';

import CustomerShow from './CustomerShow';
import { Wrapper } from './styles';

type CustomerSectionProps = {
  data: any;
};

const CustomerSection = ({ data }: CustomerSectionProps) => (
  <Wrapper>
    <Column width="100%" alignItems="center" styles={{ gap: 12 }}>
      <Column width="100%" alignItems="center" styles={{ maxWidth: '720px', gap: 12 }}>
        <Text weight="extraBold" className={classNames('u-title')} styles={{ textAlign: 'center' }}>
          {data?.title}
        </Text>
        {data.description}
      </Column>
    </Column>
    <Space height={48} />
    <CustomerShow data={data.customers} lineNumber={1} amountChild={8} />
    <CustomerShow data={data.users} lineNumber={1} amountChild={8} />
  </Wrapper>
);

export default CustomerSection;
