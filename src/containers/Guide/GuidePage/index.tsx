import classNames from 'classnames';
import { Column, Space, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { guideData, guidePage } from '../data/guideData';
import BreadCrumb from './components/Breadcrumb';
import ContentSection from './components/ContentSection';
import { Wrapper } from './styles';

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
            <Column alignItems="center" styles={{ maxWidth: '720px', gap: 12 }}>
              <Text className={classNames('u-title')} weight="extraBold" styles={{ textAlign: 'center' }}>
                {guidePage[locale].title}
              </Text>
              <Text weight="medium" styles={{ textAlign: 'center' }}>
                {guidePage[locale].description}
              </Text>
            </Column>
          </Column>
          <Space height={36} />
          <Column width="100%" alignItems="center">
            <ContentSection data={guideData[locale]} />
          </Column>
        </div>
      </Wrapper>
    </>
  );
};

export default QuestionAnswerPage;
