import { EnvironmentFilled } from '@ant-design/icons';
import { Row, Text, Column, Space } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { JobInterface } from '@src/data/interfaces';

import { Wrapper, Content, Line } from './style';

type RecruitmentItemProps = {
  data: JobInterface;
};

const RecruitmentItem = ({ data }: RecruitmentItemProps) => {
  const router = useRouter();

  const handleRedirectToRecruitDetail = () => {
    router.push(`/tuyen-dung/${data.id}`);
  };

  return (
    <Wrapper isNew={data?.isNew} onClick={handleRedirectToRecruitDetail}>
      <Content>
        <Column>
          <Text size="sm" color="dart" styles={{ fontWeight: '700 !important' }} lineHeight="22px">
            {data?.title}
          </Text>
          <Space height={8} />
          <Row>
            <EnvironmentFilled style={{ color: '#8C8C8C' }} />
            <Space width={6} />
            <Text size="xxs" color="secondary">
              {data?.location}
            </Text>
            <Space width={12} />
            <Line />
            <Space width={12} />
            <Text size="xxs" color="secondary">
              {data?.time}
            </Text>
          </Row>
          <Space height={8} />
          <Text color="secondary" lineHeight="24px" lineNumber={3}>
            {data?.description}
          </Text>
        </Column>
      </Content>
    </Wrapper>
  );
};

export default RecruitmentItem;
