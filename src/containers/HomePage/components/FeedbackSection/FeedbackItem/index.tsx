import { Row, Col } from 'antd';
import { Column, Text, Row as CRow, Avatar, AvatarShape } from 'farmhub-ui-core';
import React from 'react';

import { useAppSelector } from '@src/app';
import { LeftArrowOutlineIcon, RightArrowOutlineIcon, StarFilledIcon } from '@src/components/Icons';
import { selectAppDevice } from '@src/slice';
import { DEVICES } from '@src/utils';

import { Head, Wrapper, Content, Image, PrevButton, NextButton, ImageWrapper, AvatarWrapper } from './styles';

type FeedbackItemProps = {
  data: any;
  disabledPrev: boolean;
  disabledNext: boolean;
  onClick: () => void;
  onPrev: () => void;
  onNext: () => void;
};

const FeedbackItem = ({ disabledNext, disabledPrev, data, onPrev, onNext, onClick }: FeedbackItemProps) => {
  const appDevice = useAppSelector(selectAppDevice);

  const handleRedirect = () => {
    window.open(data.website, appDevice.device == DEVICES.DESKTOP ? '_blank' : '_self');
  };

  return (
    <Wrapper className="feedback-item--wrapper" color={data.color}>
      <Head onClick={onClick}>
        <Text className="title" size="md" color="white" weight="extraBold">
          {data.title}
        </Text>
      </Head>
      <Content className="feedback-item--content">
        <Row gutter={[18, 18]} align="middle" style={{ height: '100%' }}>
          <Col lg={12}>
            <ImageWrapper>
              <Image src={data.image} />
            </ImageWrapper>
          </Col>
          <Col lg={12}>
            <Column styles={{ height: '100%' }} justifyContent="space-between">
              <Column styles={{ gap: 12 }}>
                <CRow justifyContent="space-between">
                  <CRow width="fit-content" styles={{ gap: 6 }}>
                    <AvatarWrapper>
                      <Avatar size={36} src={data.avatar} shape={AvatarShape.Circle} />
                    </AvatarWrapper>

                    <Text size="sm" weight="bold" color="white">
                      {data.title}
                    </Text>
                  </CRow>
                  <Text size="xxs" color="white" onClick={handleRedirect}>
                    Website:{' '}
                    <Text
                      size="xxs"
                      color="white"
                      styles={{ cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: '3px' }}
                    >
                      {data.website.replace('https://', '')}
                    </Text>
                  </Text>
                </CRow>

                <Text color="white">{`"${data.content}"`}</Text>
                <CRow justifyContent="space-between">
                  <CRow width="fit-content">
                    {[1, 2, 3, 4, 5].map((item: number) => (
                      <StarFilledIcon width="20px" height="20px" color="yellow" />
                    ))}
                  </CRow>
                  <Text size="xxs" color="white" styles={{ fontStyle: 'italic' }}>
                    {data.actor}
                  </Text>
                </CRow>
              </Column>
              <CRow justifyContent="space-between">
                {disabledPrev ? (
                  <div />
                ) : (
                  <PrevButton onClick={onPrev}>
                    <LeftArrowOutlineIcon />
                  </PrevButton>
                )}

                {disabledNext ? (
                  <div />
                ) : (
                  <NextButton onClick={onNext}>
                    <RightArrowOutlineIcon />
                  </NextButton>
                )}
              </CRow>
            </Column>
          </Col>
        </Row>
      </Content>
    </Wrapper>
  );
};

export default FeedbackItem;
