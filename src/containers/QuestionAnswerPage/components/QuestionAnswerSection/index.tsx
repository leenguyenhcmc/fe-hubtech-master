/* eslint-disable react/no-array-index-key */
import { CollapsePanel, Text } from 'farmhub-ui-core';
import React from 'react';

import { CCollapse } from './styles';

type QuestionAnswerSectionProps = {
  data: any;
};

const QuestionAnswerSection = ({ data }: QuestionAnswerSectionProps) => (
  <CCollapse defaultActiveKey={[0]}>
    {data.map((item: any, index: number) => (
      <CollapsePanel header={item.question} key={index}>
        <div dangerouslySetInnerHTML={{ __html: item.answer }} />
      </CollapsePanel>
    ))}
  </CCollapse>
);

export default QuestionAnswerSection;
