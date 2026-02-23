import { DoubleRightOutlined } from '@ant-design/icons';
import classNames from 'classnames';
import { Breadcrumb, BreadcrumbItem, Text } from 'farmhub-ui-core';
import Link from 'next/link';
import { useRouter } from 'next/router';
import * as React from 'react';

import { guideData } from '@src/containers/Guide/data/guideData';
import { breadcrumbData } from '@src/data';

import { Wrapper } from './styles';

const BreadCrumb = (): JSX.Element => {
  const router = useRouter();
  const { locale = 'vi' } = router;
  const [guide, setGuide] = React.useState<any>({});

  React.useEffect(() => {
    const ids = router?.query.id ?? [];
    if (router && router.query && Object.keys(router.query).includes('id') && ids?.length > 0) {
      const id = ids[0];

      const findGuideData = guideData[locale].find((item: any) => item.id == id);

      if (findGuideData) {
        setGuide(findGuideData);
      }
    }
  }, [router?.query]);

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
            <Link href="/huong-dan">{breadcrumbData[locale].guide}</Link>
          </Text>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <Text color="main" weight="medium" style={{ cursor: 'pointer' }}>
            {guide.title}
          </Text>
        </BreadcrumbItem>
      </Breadcrumb>
    </Wrapper>
  );
};

export default BreadCrumb;
