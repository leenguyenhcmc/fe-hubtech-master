import { DoubleRightOutlined } from '@ant-design/icons';
import classNames from 'classnames';
import { Breadcrumb, BreadcrumbItem, Text } from 'farmhub-ui-core';
import Link from 'next/link';
import { useRouter } from 'next/router';
import * as React from 'react';

import { breadcrumbData } from '@src/data';

import { Wrapper } from './styles';

const BreadCrumb = (): JSX.Element => {
  const router = useRouter();
  const { locale = 'vi' } = router;

  return (
    <Wrapper className={classNames('u-padding-horizontal', 'u-content')}>
      <Breadcrumb separator={<DoubleRightOutlined />}>
        <BreadcrumbItem>
          <Text color="primary" weight="bold">
            <Link href="/">{breadcrumbData[locale].home}</Link>
          </Text>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <Text color="main" weight="medium" style={{ cursor: 'pointer' }}>
            {breadcrumbData[locale].question}
          </Text>
        </BreadcrumbItem>
      </Breadcrumb>
    </Wrapper>
  );
};

export default BreadCrumb;
