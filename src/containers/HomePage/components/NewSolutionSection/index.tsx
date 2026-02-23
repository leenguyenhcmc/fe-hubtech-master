/* eslint-disable react/no-array-index-key */
import { Col, Row } from 'antd';
import classNames from 'classnames';
import { CollapsePanel, Column, Text, Row as CRow } from 'farmhub-ui-core';
import React from 'react';

import { Animation } from '@src/hoc';

import { CCollapse, Wrapper, WrapperImage } from './styles';

type NewSolutionSectionProps = {
  data: any;
  position?: 'left' | 'right';
};

const NewSolutionSection = ({ data, position = 'left' }: NewSolutionSectionProps) => {
  const [activeKey, setActiveKey] = React.useState('0');
  const [image, setImage] = React.useState(data.items[0].image);

  const handleUpdateImage = (val: string) => {
    if (val) {
      setActiveKey(activeKey);
      setImage(data.items[Number(val)].image);
    }
  };

  React.useEffect(() => {
    setImage(data.items[Number(activeKey)].image);
  }, [data]);

  return (
    <Wrapper>
      <div className={classNames('u-section')}>
        {position == 'left' ? (
          <Row
            gutter={[
              { xs: 24, sm: 36, lg: 64 },
              { xs: 24, sm: 36, lg: 64 },
            ]}
          >
            <Col xs={24} md={11}>
              <Column width="100%" styles={{ gap: 18, paddingTop: 12 }}>
                <Column styles={{ gap: 12 }}>
                  <Text weight="bold" color="main">
                    {data.label}
                  </Text>
                  <Text weight="extraBold" className={classNames('u-title')}>
                    {data.title}
                  </Text>
                  <Text weight="medium" color="secondary" lineHeight="26px">
                    {data.description}
                  </Text>
                </Column>
                <CCollapse accordion defaultActiveKey={['0']} onChange={(val: any) => handleUpdateImage(val)}>
                  {data.items.map((item: any, index: number) => (
                    <CollapsePanel
                      header={
                        <CRow styles={{ gap: 8 }}>
                          {item.icon}
                          <Text weight="bold" color="primary">
                            {item.title}
                          </Text>
                        </CRow>
                      }
                      key={`${index}`}
                    >
                      <Text weight="medium" color="secondary" lineHeight="26px">
                        {item.description}
                      </Text>
                    </CollapsePanel>
                  ))}
                </CCollapse>
              </Column>
            </Col>

            <Col xs={24} md={13}>
              <Animation>
                <WrapperImage background={data.background}>
                  <img src={image} alt="truy xuát" />
                </WrapperImage>
              </Animation>
            </Col>
          </Row>
        ) : (
          <Row
            gutter={[
              { xs: 24, sm: 36, lg: 64 },
              { xs: 24, sm: 36, lg: 64 },
            ]}
          >
            <Col xs={24} md={13}>
              <Animation>
                <WrapperImage background={data.background}>
                  <img src={image} alt="truy xuát" />
                </WrapperImage>
              </Animation>
            </Col>

            <Col xs={24} md={11}>
              <Column width="100%" styles={{ gap: 18, paddingTop: 12 }}>
                <Column styles={{ gap: 12 }}>
                  <Text weight="bold" color="main">
                    {data.label}
                  </Text>
                  <Text weight="extraBold" className={classNames('u-title')}>
                    {data.title}
                  </Text>
                  <Text weight="medium" color="secondary" lineHeight="26px">
                    {data.description}
                  </Text>
                </Column>
                <CCollapse accordion defaultActiveKey={['0']} onChange={(val: any) => handleUpdateImage(val)}>
                  {data.items.map((item: any) => (
                    <CollapsePanel
                      header={
                        <CRow styles={{ gap: 8 }}>
                          {item.icon}
                          <Text weight="bold" color="primary">
                            {item.title}
                          </Text>
                        </CRow>
                      }
                      key={item.key}
                    >
                      <Text weight="medium" color="secondary" lineHeight="26px">
                        {item.description}
                      </Text>
                    </CollapsePanel>
                  ))}
                </CCollapse>
              </Column>
            </Col>
          </Row>
        )}
      </div>
    </Wrapper>
  );
};

export default NewSolutionSection;
