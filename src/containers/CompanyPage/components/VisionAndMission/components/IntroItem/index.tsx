import React from 'react';

import DescriptionItem from '../DescriptionItem';
import { Wrapper } from './styles';

export interface IntroItemProps {
  img: any;
  title: string;
  descriptions: string[];
  typeAnimation?: 'left' | 'right';
}

const IntroItem = ({ img, title, descriptions, typeAnimation }: IntroItemProps) => (
  <Wrapper>
    <div className="icon">
      <img src={img} alt="intro" />
    </div>
    <div className="title">{title}</div>
    {descriptions.map(item => (
      <DescriptionItem key={item} description={item} />
    ))}
  </Wrapper>
);

export default IntroItem;
