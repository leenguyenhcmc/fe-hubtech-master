import { Row as CRow, Col } from 'antd';
import { Row, Text } from 'farmhub-ui-core';
import React from 'react';

import InformationSection from '../InformationSection';
import ObjectType from '../ObjectType';
import Segmented from '../Segmented';
import { SegmentedInterface } from '../Segmented/interfaces';
import { Wrapper } from './styles';

type SolutionSectionProps = {
  id: string;
  title: string;
  data: SegmentedInterface[];
  color: string;
  background: string;
  position?: 'left' | 'center' | 'right';
  type?: 'supplier' | 'store' | 'customer' | 'support';
};

const SolutionSection = ({
  id,
  title,
  data,
  color,
  background,
  position = 'left',
  type = 'support',
}: SolutionSectionProps) => {
  const [activeData, setActiveData] = React.useState<SegmentedInterface>(data[0]);

  const handleChangeACtiveData = (val: SegmentedInterface) => {
    setActiveData(val);
  };

  const renderHeader = {
    left: (
      <CRow gutter={[12, 12]}>
        <Col xs={24} lg={5}>
          <ObjectType
            type={type}
            background={color}
            label={
              <Text weight="bold" styles={{ fontWeight: '700 !important', width: '130px' }}>
                {title}
              </Text>
            }
          />
        </Col>

        <Col xs={24} lg={19}>
          <Segmented id={id} data={data} color={color} onChange={handleChangeACtiveData} />
        </Col>
      </CRow>
    ),
    center: (
      <CRow gutter={[12, 12]}>
        <Col xs={24} lg={6}>
          <ObjectType
            type={type}
            background={color}
            label={
              <Text weight="bold" styles={{ fontWeight: '700 !important', width: '130px' }}>
                {title}
              </Text>
            }
          />
        </Col>
        <Col xs={24} lg={12}>
          <Segmented id={id} data={data} color={color} onChange={handleChangeACtiveData} position={position} />
        </Col>
        <Col span={6} />
      </CRow>
    ),
    right: (
      <CRow gutter={[12, 12]}>
        <Col xs={24} lg={12}>
          <ObjectType
            type={type}
            background={color}
            label={
              <Text weight="bold" styles={{ fontWeight: '700 !important', width: '130px' }}>
                {title}
              </Text>
            }
          />
        </Col>
        <Col xs={24} lg={12}>
          <Segmented id={id} data={data} color={color} onChange={handleChangeACtiveData} />
        </Col>
      </CRow>
    ),
  };

  return (
    <Wrapper background={background}>
      {renderHeader[position]}
      <InformationSection
        key={activeData.id}
        color={color}
        position={position}
        title={activeData.content?.title ?? ''}
        description={activeData.content?.description ?? ''}
        image={activeData.content?.image ?? ''}
        video={activeData.content?.video}
      />
    </Wrapper>
  );
};

export default SolutionSection;
