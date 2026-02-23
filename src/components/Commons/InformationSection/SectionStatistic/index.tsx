import { Row, Col } from 'antd';
import { Row as CRow, Text } from 'farmhub-ui-core';
import React from 'react';

import { QRCodeOutlineIcon } from '@src/components/Icons';
import { icons } from '@src/data/app/icons';

import { IconWrapper } from './styles';

type SectionStatisticProps = {
  color: string;
  data?: any[];
};

const SectionStatistic = ({ color, data }: SectionStatisticProps) => (
  <Row gutter={[14, 14]} style={{ width: '100%' }}>
    {data?.map((item: any) => (
      <Col xs={24} md={12}>
        <CRow width="fit-content" styles={{ gap: 8 }}>
          <IconWrapper color={color}>
            {Object.keys(icons).includes(item.icon) ? (
              icons[(item?.icon ?? '') as string]
            ) : (
              <QRCodeOutlineIcon width="18px" height="18px" />
            )}
          </IconWrapper>
          <Text weight="extraBold" styles={{ color }}>
            {item?.value ?? ''}
          </Text>
        </CRow>
      </Col>
    ))}
  </Row>
);

export default SectionStatistic;
