/* eslint-disable dot-notation */
import { Col, Row } from 'antd';
import classNames from 'classnames';
import { Column, Space, TabPane, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import Empty, { dataEmpty } from '@src/components/Empty';
import { labelData } from '@src/data/app/label';

import { postData } from '../data/guideData';
import GuideStepItem from '../GuidePartPage/components/GuideStepItem';
import BreadCrumb from './components/Breadcrumb';
import { Content, CTabs, GuidePart, TabsWrapper, Wrapper } from './styles';

const GuideDetailPage = () => {
  const router = useRouter();
  const { locale = 'vi' } = router;
  const [guide, setGuide] = React.useState<any>({});
  const [data, setData] = React.useState<any[]>([]);

  React.useEffect(() => {
    const ids = router?.query['id'] ?? [];
    if (router && router.query && Object.keys(router.query).includes('id') && ids?.length > 0) {
      const findGuideData = postData[locale].find((item: any) => item.id == ids[1]);

      if (findGuideData) {
        setGuide(findGuideData);
        const temp = postData[locale].filter((item: any) => item.sectionID == findGuideData.sectionID);
        setData(temp);
      }
    }
  }, [router?.query]);

  return (
    <>
      <Wrapper>
        <div className={classNames('u-section')}>
          <BreadCrumb />
          <Space height={36} />
          <Column alignItems="center" styles={{ width: '100%' }}>
            <Column alignItems="center" styles={{ maxWidth: '720px', gap: 8 }}>
              <Text className={classNames('u-title')} weight="extraBold" styles={{ textAlign: 'center' }}>
                {guide?.title}
              </Text>
              <Text weight="medium" styles={{ maxWidth: '640px', textAlign: 'center' }}>
                {guide?.description}
              </Text>
            </Column>
          </Column>
          <Space height={36} />

          <Row gutter={[18, 18]}>
            <Col xs={24} lg={16}>
              <TabsWrapper>
                <CTabs defaultActiveKey="1">
                  <TabPane tab={labelData[locale].labelDesktop} key="1">
                    <Content>
                      {guide?.content?.desktop ? (
                        <div dangerouslySetInnerHTML={{ __html: guide?.content?.desktop ?? '' }} />
                      ) : (
                        <Empty img={dataEmpty.COMMENT} description="Chưa có nội dung hướng dẫn" />
                      )}
                    </Content>
                  </TabPane>
                  <TabPane tab={labelData[locale].labelMobile} key="2">
                    <Content>
                      {guide?.content?.mobile ? (
                        <div dangerouslySetInnerHTML={{ __html: guide?.content?.mobile ?? '' }} />
                      ) : (
                        <Empty img={dataEmpty.COMMENT} description="Chưa có nội dung hướng dẫn" />
                      )}
                    </Content>
                  </TabPane>
                </CTabs>
              </TabsWrapper>
            </Col>
            <Col xs={24} lg={8}>
              <GuidePart>
                <Column width="100%" styles={{ gap: 12 }}>
                  {data.map((item: any) => (
                    <GuideStepItem data={item} isDetail />
                  ))}
                </Column>
              </GuidePart>
            </Col>
          </Row>
        </div>
      </Wrapper>
    </>
  );
};

export default GuideDetailPage;
