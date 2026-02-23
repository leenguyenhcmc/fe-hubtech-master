import { Column, Row, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { ArrowRightIcon } from '@src/components/Icons';
import { guideData } from '@src/containers/Guide/data/guideData';

import { Wrapper } from './styles';

type GuildStepItemProps = {
  data: any;
  isDetail?: boolean;
};

const GuildStepItem = ({ data, isDetail = false }: GuildStepItemProps) => {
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

  const handleRedirectGuideDetail = () => {
    router.push(`/huong-dan/${guide?.id}/${data?.id}`, undefined, { shallow: true });
  };

  return (
    <Wrapper onClick={handleRedirectGuideDetail}>
      <Row styles={{ gap: 12 }}>
        <Column styles={{ gap: 4 }}>
          <Text weight="bold" color="dark">
            {data?.title}
          </Text>
          {!isDetail && (
            <Text weight="medium" size="xxs" color="secondary">
              {data?.description}
            </Text>
          )}
        </Column>
        <ArrowRightIcon width="16px" height="16px" />
      </Row>
    </Wrapper>
  );
};

export default GuildStepItem;
