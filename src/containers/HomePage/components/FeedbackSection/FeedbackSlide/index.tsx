import React from 'react';

import Carousel from '@src/components/Carousel';

import FeedbackSlideItem from '../FeedbackSlideItem';

type FeedbackCollapseProps = {
  data: any;
};

const FeedbackSlide = ({ data }: FeedbackCollapseProps) => (
  <Carousel paddingItem="0px" slidesPerRowDesktop={3} slidesPerRowMobile={1} slidesPerRowTablet={2}>
    {data.map((item: any) => (
      <FeedbackSlideItem data={item} />
    ))}
  </Carousel>
);

export default FeedbackSlide;
