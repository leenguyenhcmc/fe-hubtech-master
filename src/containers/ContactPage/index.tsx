import { Row, Col } from 'antd';
import classNames from 'classnames';
import { Column, Space, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';
import { Helmet } from 'react-helmet';

import { actionData, contactData } from '@src/data';

import ActionItem from './components/ActionItem';
import BreadCrumb from './components/Breadcrumb';
import Information from './components/Information';
import { FormWrapper, Wrapper } from './styles';

const ContactPage = () => {
  const router = useRouter();
  const { locale = 'vi' } = router;

  React.useEffect(() => {
    const iframe = document.getElementsByTagName('iframe')[0];

    if (iframe) {
      iframe.src = contactData[locale].form;
    }
  }, [locale]);

  return (
    <>
      <Wrapper>
        <div className={classNames('u-section')}>
          <BreadCrumb />
          <Space height={36} />
          <Column alignItems="center" styles={{ width: '100%' }}>
            <Column alignItems="center" styles={{ maxWidth: '520px', gap: 6 }}>
              <Text className={classNames('u-title')} weight="extraBold" styles={{ textAlign: 'center' }}>
                {contactData[locale].title}
              </Text>
              <Text weight="medium" styles={{ textAlign: 'center' }}>
                {contactData[locale].description}
              </Text>
            </Column>
          </Column>
          <Space height={36} />
          <Row gutter={[36, 18]}>
            <Col xs={24} lg={13}>
              <Information data={contactData[locale].detail} />
              <Space height={18} />
              <Row gutter={[18, 18]}>
                {actionData[locale].map((item: any) => (
                  <Col xs={24} lg={12}>
                    <ActionItem data={item} />
                  </Col>
                ))}
              </Row>
            </Col>
            <Col xs={24} lg={11}>
              <FormWrapper>
                <div
                  key={contactData[locale].form}
                  className="scheduler-inline-widget"
                  data-url={contactData[locale].form}
                  style={{ width: '100%', height: '600px' }}
                />
                <Helmet>
                  <script src="https://hubtechnology.larksuite.com/scheduler/embed/scheduler-widget.js" />
                </Helmet>
              </FormWrapper>
            </Col>
          </Row>
        </div>
      </Wrapper>
    </>
  );
};

export default ContactPage;
