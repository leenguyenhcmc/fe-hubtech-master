import { Column, Row, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { useAppSelector } from '@src/app';
import { CheckFilledIcon, NextOutlineIcon } from '@src/components/Icons';
import NewFeatureTag from '@src/components/Tag/NewFeatureTag';
import { selectAppDevice } from '@src/slice';
import { theme } from '@src/styled';
import { DEVICES } from '@src/utils';

import { CButton, Wrapper } from './styles';

type PricingItemProps = {
  data: any;
  packageType: string;
};

const PricingItem = ({ data, packageType }: PricingItemProps) => {
  const router = useRouter();
  const appDevice = useAppSelector(selectAppDevice);

  const handleRedirect = () => {
    if (data.route == 'https://hoptacxaso.asia/') {
      window.open('https://hoptacxaso.asia/', appDevice.device == DEVICES.DESKTOP ? '_blank' : '_self');
    } else {
      router.push(data.route);
    }
  };

  return (
    <Wrapper color={data.color} isPopular={data.isPopular}>
      <Column width="100%" styles={{ background: data.color, padding: '24px' }}>
        <Row styles={{ gap: 6 }}>
          <Text size="lg" weight="extraBold" color="dark">
            {data.title}
          </Text>

          {data.isPopular && (
            <Text
              lineHeight="24px"
              size="xxs"
              weight="bold"
              color="main"
              styles={{ padding: '0px 12px', borderRadius: '999px', background: '#FFFFFF' }}
            >
              Phổ biến
            </Text>
          )}
        </Row>

        <Text size="xs" color="primary" weight="medium">
          {data.description}
        </Text>
      </Column>

      <Column width="100%" styles={{ height: '100%', padding: '24px', gap: 24 }} justifyContent="space-between">
        <ul>
          {data.features.map((item: any) => (
            <li>
              <Row styles={{ gap: 8 }} alignItems="flex-start">
                <Row width="fit-content" styles={{ flexShrink: 0, paddingTop: 1.5 }}>
                  <CheckFilledIcon width="18px" height="18px" color={data.color} />
                </Row>

                <Text weight="medium" color="secondary">
                  {item.label} {item.isBeta && <NewFeatureTag text="Beta" />}
                </Text>
              </Row>
            </li>
          ))}
        </ul>
        <Column width="100%" alignItems="center" styles={{ gap: 12 }}>
          <Row alignItems="flex-end" styles={{ gap: 6 }}>
            <Text size="lg" color="dark" weight="extraBold" lineHeight="28px">
              {data[packageType]}
            </Text>
            <Text size="xs" weight="medium">
              / {data.condition}
            </Text>
          </Row>

          <CButton width="100%" color={data.color} onClick={handleRedirect}>
            <Row justifyContent="center" styles={{ gap: 6 }}>
              <Text>{data.textButton}</Text>
              <NextOutlineIcon width="18px" color={theme.colors.primary.dark} />
            </Row>
          </CButton>
        </Column>
      </Column>
    </Wrapper>
  );
};

export default PricingItem;
