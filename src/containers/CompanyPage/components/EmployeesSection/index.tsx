import { Tabs } from 'antd';
import { Column, Space, Text } from 'farmhub-ui-core';
import React from 'react';

import Carousel from '@src/components/Carousel';

import EmployeeItem from './EmployeeItem';
import { Wrapper } from './styles';

type EmployeesSectionProps = {
  data: any;
};

function EmployeesSection({ data }: EmployeesSectionProps) {
  return (
    <Wrapper>
      <div className="inner u-padding-horizontal u-content">
        <Column alignItems="center" styles={{ gap: 6 }}>
          <Text color="main" weight="extraBold">
            {data.label}
          </Text>
          <Text
            className="u-title"
            size="lg"
            weight="extraBold"
            color="primary"
            styles={{ display: 'block', textAlign: 'center' }}
          >
            {data.title}
          </Text>
        </Column>

        <Space height={48} />

        <Tabs defaultActiveKey="1" centered>
          {data.items.map((item: any) => (
            <Tabs.TabPane forceRender key={item.key} tab={item.title} style={{ paddingTop: '24px' }}>
              <Carousel slidesPerRowDesktop={4} slidesPerRowTablet={2} slidesPerRowMobile={1}>
                {item.employees.map((employee: any) => (
                  <EmployeeItem data={employee} />
                ))}
              </Carousel>
            </Tabs.TabPane>
          ))}
        </Tabs>
      </div>
    </Wrapper>
  );
}

export default EmployeesSection;
