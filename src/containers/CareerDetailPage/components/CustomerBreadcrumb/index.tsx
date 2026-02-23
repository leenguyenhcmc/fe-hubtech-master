import { DoubleRightOutlined } from '@ant-design/icons';
import { Breadcrumb } from 'antd';
import classNames from 'classnames';
import { Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { breadcrumbData } from '@src/data';
import { theme } from '@src/styled';

import { Wrapper } from './style';

export interface CardDataType {
  title: string;
}

function CustomerBreadcrumb({ data }: { data: any }): JSX.Element {
  const router = useRouter();
  const { locale = 'vi' } = router;

  return (
    <Wrapper className={classNames('u-padding-horizontal', 'u-content')}>
      <Breadcrumb separator={<DoubleRightOutlined />}>
        <Breadcrumb.Item onClick={() => router.push('/')}>{breadcrumbData[locale].home}</Breadcrumb.Item>
        <Breadcrumb.Item onClick={() => router.push('/tuyen-dung')}>
          {breadcrumbData[locale].recruitment}
        </Breadcrumb.Item>
        <Breadcrumb.Item>
          <Text weight="bold" styles={{ color: `${theme.colors.primary.main}` }}>
            {data.title}
          </Text>
        </Breadcrumb.Item>
      </Breadcrumb>
    </Wrapper>
  );
}
export default CustomerBreadcrumb;
