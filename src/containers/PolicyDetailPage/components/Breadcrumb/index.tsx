import { DoubleRightOutlined } from '@ant-design/icons';
import classNames from 'classnames';
import { Breadcrumb, BreadcrumbItem, Text } from 'farmhub-ui-core';
import Link from 'next/link';
import { useRouter } from 'next/router';
import * as React from 'react';

import { breadcrumbData } from '@src/data';

import { Wrapper } from './styles';

interface Props {
  data: any;
}

const BreadCrumb = ({ data }: Props): JSX.Element => {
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
          <Text color="primary" weight="bold">
            <Link href="/chinh-sach">{breadcrumbData[locale].policy}</Link>
          </Text>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <Text
            color="main"
            weight="medium"
            style={{ cursor: 'pointer' }}
            onClick={() => router.push(`/chinh-sach/${data.id}`)}
          >
            {data.title}
          </Text>
        </BreadcrumbItem>
      </Breadcrumb>
    </Wrapper>
  );
};

export default BreadCrumb;
