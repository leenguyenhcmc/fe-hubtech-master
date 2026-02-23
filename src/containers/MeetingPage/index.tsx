import { Form, Row } from 'antd';
import classNames from 'classnames';
import { Column, Space, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';
import { Helmet } from 'react-helmet';

import { meetingData } from '@src/data';

import BreadCrumb from './components/Breadcrumb';
import { Wrapper } from './styles';

const MeetingPage = () => {
  const router = useRouter();
  const { locale = 'vi' } = router;

  React.useEffect(() => {
    const iframe = document.getElementsByTagName('iframe')[0];

    if (iframe) {
      iframe.src = meetingData[locale].form;
    }
  }, [locale]);

  return (
    <>
      <Wrapper>
        <div className={classNames('u-section')}>
          <BreadCrumb />
          <Space height={36} />
          <Column alignItems="center" styles={{ width: '100%' }}>
            <Column alignItems="center" styles={{ maxWidth: '520px', gap: 12 }}>
              <Text className={classNames('u-title')} weight="extraBold" styles={{ textAlign: 'center' }}>
                {meetingData[locale].title}
              </Text>
              <Text weight="medium" styles={{ textAlign: 'center' }}>
                {meetingData[locale].description}
              </Text>
            </Column>
          </Column>
          <Space height={36} />
          <Row>
            <div
              className="scheduler-inline-widget"
              data-url={meetingData[locale].form}
              style={{ width: '100%', height: '600px' }}
            />
            {/* <Col lg={9}>
              <InformationMeeting />
            </Col>
            <Col lg={15}>
              <FormMeeting />
            </Col>  */}
          </Row>
        </div>
        <Helmet>
          <script src="https://hubtechnology.larksuite.com/scheduler/embed/scheduler-widget.js" />
        </Helmet>
      </Wrapper>
    </>
  );
};

export default MeetingPage;
