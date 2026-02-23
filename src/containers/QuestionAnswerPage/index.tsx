import { Row, Col } from 'antd';
import classNames from 'classnames';
import { Column, Space, TabPane, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { actionData } from '@src/data';

import ActionItem from '../ContactPage/components/ActionItem';
import BreadCrumb from './components/Breadcrumb';
import QuestionAnswerSection from './components/QuestionAnswerSection';
import { faqPage, faqsData } from './data/faqsData';
import { CTabs, Content, TabsWrapper, Wrapper } from './styles';

const QuestionAnswerPage = () => {
  const router = useRouter();
  const { locale = 'vi' } = router;

  return (
    <>
      <Wrapper>
        <div className={classNames('u-section')}>
          <BreadCrumb />
          <Space height={36} />
          <Column alignItems="center" styles={{ width: '100%' }}>
            <Column alignItems="center" styles={{ maxWidth: '520px' }}>
              <Text className={classNames('u-title')} weight="extraBold" styles={{ textAlign: 'center' }}>
                {faqPage[locale].title}
              </Text>
              <Text styles={{ textAlign: 'center' }}>{faqPage[locale].description}</Text>
            </Column>
          </Column>
          <Space height={36} />
          <Column width="100%" alignItems="center" styles={{ gap: 24 }}>
            <Content>
              <Column width="100%" alignItems="center" styles={{ gap: 24 }}>
                <TabsWrapper>
                  <CTabs defaultActiveKey={faqsData[locale][0].id} centered>
                    {faqsData[locale].map((item: any) => (
                      <TabPane tab={item.title} key={item.id}>
                        <QuestionAnswerSection data={item.items} />
                      </TabPane>
                    ))}
                  </CTabs>
                </TabsWrapper>
                <Row gutter={[18, 18]}>
                  {actionData[locale].map((item: any) => (
                    <Col xs={24} lg={12}>
                      <ActionItem data={item} />
                    </Col>
                  ))}
                </Row>
              </Column>
            </Content>
          </Column>
        </div>
      </Wrapper>
    </>
  );
};

export default QuestionAnswerPage;
