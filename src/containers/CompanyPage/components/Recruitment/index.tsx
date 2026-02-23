import { Col } from 'antd';
import { Column, Space, Text } from 'farmhub-ui-core';
import React from 'react';

import RecruitmentItem from './RecruitmentItem';
import { Wrapper, CRow } from './style';

function Recruitment({ data }: { data: any }): JSX.Element {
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

        <div className="items-wrap">
          <CRow gutter={[24, 24]}>
            {data.items?.map((item: any) => (
              <Col xs={24} md={12} lg={8}>
                <RecruitmentItem key={item.title} data={item} />
              </Col>
            ))}
          </CRow>
        </div>
      </div>
    </Wrapper>
  );
}
export default Recruitment;
