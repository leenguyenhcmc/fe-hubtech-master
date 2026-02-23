import { EnvironmentFilled } from '@ant-design/icons';
import { Text, Space, Row } from 'farmhub-ui-core';
import React from 'react';

import { Line } from './style';

function SubInformation({ data }: { data: any }): JSX.Element {
  return (
    <Row>
      <EnvironmentFilled style={{ color: '#8C8C8C' }} />
      <Space width={6} />
      <Text size="xxs" color="secondary">
        {data.location}
      </Text>
      <Space width={12} />
      <Line />
      <Space width={12} />
      <Text size="xxs" color="secondary">
        {data.time}
      </Text>
      <Space width={12} />
      <Line />
      <Space width={12} />
      <Text size="xxs" color="secondary">
        22-ITC-0385
      </Text>
    </Row>
  );
}
export default SubInformation;
