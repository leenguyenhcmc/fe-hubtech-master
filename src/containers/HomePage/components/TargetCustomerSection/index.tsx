/* eslint-disable react/no-array-index-key */
/* eslint-disable react/jsx-no-undef */
import classNames from 'classnames';
import { Column, Space, Text } from 'farmhub-ui-core';
import React from 'react';

import { CTabs, TabTitle, Wrapper } from './styles';
import TargetCustomerItem from './TargetCustomerItem';

type TargetCustomerSectionProps = {
  data: any;
};

const TargetCustomerSection = ({ data }: TargetCustomerSectionProps) => (
  <Wrapper>
    <div className={classNames('u-section')}>
      <Column width="100%" alignItems="center" styles={{ gap: 12 }}>
        <Column width="100%" alignItems="center" styles={{ maxWidth: '640px', gap: 12 }}>
          <Text weight="extraBold" className={classNames('u-title')} styles={{ textAlign: 'center' }}>
            {data.title}
          </Text>
          <Text weight="medium" color="secondary" styles={{ textAlign: 'center', maxWidth: '535px' }}>
            {data.description}
          </Text>
        </Column>
      </Column>

      <Space height={36} />
      <CTabs defaultActiveKey="0" centered destroyInactiveTabPane={false}>
        {data.tabs.map((item: any, index: number) => (
          <CTabs.TabPane
            key={`${index}`}
            tab={
              <TabTitle color={item.head.color}>
                <img src={item.head.image} alt="nông dan" />
                <span>{item.head.title}</span>
              </TabTitle>
            }
          >
            <TargetCustomerItem background={item.head.background} data={item.content} />
          </CTabs.TabPane>
        ))}
      </CTabs>
    </div>
  </Wrapper>
);

export default TargetCustomerSection;
