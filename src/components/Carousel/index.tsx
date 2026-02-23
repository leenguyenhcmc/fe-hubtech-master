import React, { useEffect, useState } from 'react';

import { Wrapper } from './styles';

interface Props {
  children: React.ReactNode;
  widthItem?: string;
  paddingItem?: string;
  slidesPerRowMobile?: number;
  slidesPerRowTablet?: number;
  slidesPerRowDesktop?: number;
}

function Carousel({
  children,
  slidesPerRowMobile = 1,
  slidesPerRowTablet = 2,
  slidesPerRowDesktop = 3,
  widthItem = '100%',
  paddingItem = '18px',
}: Props) {
  const [slidesPerRow, setSlidesPerRow] = useState(1);

  useEffect(() => {
    const handleScreenResize = () => {
      const width = window.innerWidth;
      if (width <= 540) {
        setSlidesPerRow(slidesPerRowMobile);
      } else if (width <= 1024) {
        setSlidesPerRow(slidesPerRowTablet);
      } else {
        setSlidesPerRow(slidesPerRowDesktop);
      }
    };

    handleScreenResize();
    window.addEventListener('resize', handleScreenResize);

    return () => {
      window.removeEventListener('resize', handleScreenResize);
    };
  }, [slidesPerRowMobile, slidesPerRowTablet, slidesPerRowDesktop]);

  return (
    <Wrapper marginItem={paddingItem} centerMode centerPadding="1px" effect="fade" slidesPerRow={slidesPerRow}>
      {children}
    </Wrapper>
  );
}

export default Carousel;
