/* eslint-disable dot-notation */
import { Col, Row } from 'antd';
import classNames from 'classnames';
import { Column, Space, Text, Row as CRow } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { NextOutlineIcon } from '@src/components/Icons';
import { buttonData } from '@src/data';
import { theme } from '@src/styled';

import { guideData, guideSection } from '../data/guideData';
import BreadCrumb from './components/Breadcrumb';
import GuideStepItem from './components/GuideStepItem';
import { Wrapper } from './styles';

const GuidePartPage = () => {
  const router = useRouter();
  const { locale = 'vi' } = router;
  const [guide, setGuide] = React.useState<any>({});
  const [guideIndex, setGuideIndex] = React.useState<number>(0);
  const [data, setData] = React.useState<any[]>([]);

  React.useEffect(() => {
    const ids = router?.query['id'] ?? [];
    if (router && router.query && Object.keys(router.query).includes('id') && ids?.length > 0) {
      const id = ids[0];
      const temp = guideSection[locale].filter((item: any) => item.guideID == id);
      const findGuideData = guideData[locale].find((item: any) => item.id == id);
      const indexGuideData = guideData[locale].findIndex((item: any) => item.id == id);

      if (findGuideData) {
        setGuideIndex(indexGuideData ?? 0);
        setGuide(findGuideData);
      }

      const sectionSet = new Set(temp.map((item: any) => item.sectionID));

      const sectionData: any[] = [];

      Array.from(sectionSet).forEach((item: any) => {
        sectionData.push(temp.find((guideItem: any) => guideItem.sectionID == item));
      });

      setData(sectionData);
    }
  }, [router?.query]);

  const handleRedirect = (route: string) => {
    router.push(`/huong-dan/${route}`, undefined, { shallow: true });
  };

  return (
    <>
      <Wrapper>
        <div className={classNames('u-section')}>
          <BreadCrumb />
          <Space height={36} />
          <Column alignItems="center" styles={{ width: '100%' }}>
            <Column alignItems="center" styles={{ maxWidth: '720px', gap: 12 }}>
              <Text className={classNames('u-title')} weight="extraBold" styles={{ textAlign: 'center' }}>
                {guide?.title}
              </Text>
              <Text weight="medium" styles={{ textAlign: 'center' }}>
                {guide?.description}
              </Text>
            </Column>
          </Column>
          <Space height={36} />

          <Row gutter={[18, 12]}>
            {data.map((item: any) => (
              <Col xs={24} lg={12}>
                <GuideStepItem data={item} />
              </Col>
            ))}
          </Row>
          <Space height={24} />
          <CRow justifyContent="space-between">
            {guideIndex > 0 ? (
              <Column
                width="fit-content"
                alignItems="flex-start"
                styles={{ gap: 8, cursor: 'pointer' }}
                onClick={() => handleRedirect(`${guideData[locale][guideIndex - 1].id}`)}
              >
                <CRow width="fit-content" alignItems="center" styles={{ gap: 8 }}>
                  <div style={{ transform: 'rotate(180deg)' }}>
                    <NextOutlineIcon width="18px" color={theme.colors.primary.main} />
                  </div>
                  <Text color="main">{buttonData[locale].back}</Text>
                </CRow>
                <Text weight="bold" size="sm">
                  {guideData[locale][guideIndex - 1].title}
                </Text>
              </Column>
            ) : (
              <div />
            )}

            {guideIndex < guideData[locale].length - 1 ? (
              <Column
                width="fit-content"
                alignItems="flex-end"
                styles={{ gap: 8, cursor: 'pointer' }}
                onClick={() => handleRedirect(`${guideData[locale][guideIndex + 1].id}`)}
              >
                <CRow width="fit-content" alignItems="center" styles={{ gap: 6 }}>
                  <Text color="main">{buttonData[locale].next}</Text>
                  <NextOutlineIcon width="18px" color={theme.colors.primary.main} />
                </CRow>
                <Text weight="bold" size="sm">
                  {guideData[locale][guideIndex + 1].title}
                </Text>
              </Column>
            ) : (
              <div />
            )}
          </CRow>
        </div>
      </Wrapper>
    </>
  );
};

export default GuidePartPage;
