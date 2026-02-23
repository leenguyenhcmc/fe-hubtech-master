import { Column, Row, Text } from 'farmhub-ui-core';
import React from 'react';
import ReactPlayer from 'react-player';

import { useAppSelector } from '@src/app';
import { selectAppDevice } from '@src/slice';
import { DEVICES } from '@src/utils';

import { CTag, Title, Wrapper, WrapperVideo } from './styles';

export interface BannerDataType {
  data: any;
  image?: string | React.ReactNode;
  video?: string;
  actions?: React.ReactNode;
  statistic?: React.ReactNode;
  services?: React.ReactNode;
}

const BannerSection = ({ data, actions }: BannerDataType) => {
  const [play, setPlay] = React.useState(false);
  const appDevice = useAppSelector(selectAppDevice);
  const [height, setHeight] = React.useState<string>('calc(100vh - 64px)');

  React.useLayoutEffect(() => {
    const initTheme = () => {
      const vh = window.innerHeight;
      setHeight(`${vh - 64}px`);
    };

    setTimeout(() => {
      initTheme();
    }, 0);
  }, []);

  React.useLayoutEffect(() => {
    setPlay(true);
  }, []);

  return (
    <Wrapper height={height}>
      <Column
        width="100%"
        styles={{ height: '100%', gap: appDevice.device == DEVICES.DESKTOP ? 24 : 48 }}
        justifyContent="flex-start"
        alignItems="center"
      >
        <Column styles={{ maxWidth: '720px', gap: 12 }} alignItems="center">
          <Column styles={{ maxWidth: '560px', gap: 12 }} alignItems="center">
            <Title weight="extraBold">
              {data.title[0]}
              <Title weight="extraBold">{data.title[1]}</Title>
            </Title>
          </Column>

          <Row justifyContent="center" styles={{ gap: 8 }}>
            <CTag color="#39B54A">{data.tags[0]}</CTag>
            <CTag color="#fbb02d">{data.tags[1]}</CTag>
            <CTag color="#DD2D4A">{data.tags[2]}</CTag>
          </Row>
          <Column styles={{ maxWidth: '680px', gap: 24 }} alignItems="center">
            <Column width="100%" alignItems="center" styles={{ gap: 12 }}>
              <Text
                weight="medium"
                color="white"
                lineHeight="22px"
                styles={{ fontSize: '13px !important', textAlign: 'center' }}
              >
                {data.description[0]}{' '}
                <Text
                  weight="medium"
                  color="white"
                  lineHeight="22px"
                  styles={{
                    fontSize: '13px !important',
                    textAlign: 'center',
                    display: appDevice.device == DEVICES.DESKTOP ? 'inline-block' : 'inline',
                  }}
                >
                  {data.description[1]}
                </Text>
              </Text>
            </Column>
            {actions}
          </Column>
        </Column>

        <WrapperVideo>
          {play && (
            <ReactPlayer
              playing
              loop
              playsinline
              url={data.url}
              width="100%"
              height="100%"
              muted
              controls={false}
              config={{
                file: {
                  attributes: {
                    autoPlay: true,
                    muted: true,
                  },
                },
              }}
            />
          )}
        </WrapperVideo>
      </Column>
    </Wrapper>
  );
};

export default BannerSection;
