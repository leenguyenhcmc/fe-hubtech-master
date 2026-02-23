import { Column, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import NewFeatureTag from '@src/components/Tag/NewFeatureTag';
import { labelData } from '@src/data/app/label';

import { Wrapper } from './styles';

type ChildMenuItemProps = {
  icon: React.ReactNode;
  title: string;
  color: string;
  isProject: boolean;
  description: string;
  hoverBackground: string;
};

const ChildMenuItem = ({ icon, title, color, description, isProject, hoverBackground }: ChildMenuItemProps) => {
  const router = useRouter();
  const { locale = 'vi' } = router;

  return (
    <Wrapper iconColor={color} hoverBackground={hoverBackground}>
      {icon}
      <Column styles={{ gap: 4 }} justifyContent="flex-start">
        <Text weight="bold" color="primary" styles={{ fontSize: '13px !important' }}>
          {title} {isProject && <NewFeatureTag text={labelData[locale].labelProject} />}
        </Text>
        <Text size="xxs" weight="medium" color="secondary" styles={{ fontSize: '13px !important' }}>
          {description}
        </Text>
      </Column>
    </Wrapper>
  );
};

export default ChildMenuItem;
