import { Skeleton } from 'antd';
import { Row } from 'farmhub-ui-core';
import React from 'react';

const AccountSkeleton = () => (
  <Row width="fit-content" styles={{ gap: 12 }}>
    <Skeleton.Button active />
    <Skeleton.Avatar active shape="circle" />
    <Skeleton.Avatar active shape="circle" />
  </Row>
);

export default AccountSkeleton;
