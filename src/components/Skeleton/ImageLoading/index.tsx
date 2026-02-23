// ImageLoading.js
import { setTimeout } from 'timers';

import React, { memo, useState } from 'react';

import { Wrapper } from './styles';

function ImageLoading({ image }: { image: any }) {
  // State for showing image
  const [isImageLoaded, loadSmallImage] = useState(false);

  // Define handle
  const handleImageLoad = () => {
    setTimeout(() => {
      loadSmallImage(true);
    }, 500);
  };

  return (
    <Wrapper width={image?.width} height={image?.height}>
      <img
        {...image}
        className={isImageLoaded ? 'image__loaded' : 'image__loading'}
        alt="Hình ảnh"
        onLoad={handleImageLoad}
      />
    </Wrapper>
  );
}

export default memo(ImageLoading);
