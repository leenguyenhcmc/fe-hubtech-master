import classNames from 'classnames';
import { Column, Space } from 'farmhub-ui-core';
import React, { useCallback } from 'react';
import Gallery from 'react-photo-gallery';
import ReactPlayer from 'react-player';

import ImageLoading from '@src/components/Skeleton/ImageLoading';
import { MediaInterface } from '@src/data/interfaces';

import GallerySection from '../CompanyPage/components/GallerySection';
import CustomerBreadcrumb from './components/CustomerBreadcrumb';
import { Wrapper } from './style';

function MediaDetailPage({ data }: { data: MediaInterface }): JSX.Element {
  const renderData = () =>
    data.images?.map(item => {
      return { src: item, width: 4, height: 3 };
    });

  const imageRenderer = useCallback(
    ({ index, left, top, key, photo }) => (
      /* eslint-disable jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/no-static-element-interactions */
      <div
        style={{
          width: `${photo?.width}px`,
          height: `${photo?.height}px`,
          position: 'absolute',
          top: `${top}px`,
          left: `${left}px`,
        }}
        key={key}
        // onClick={() => handleOpenLightbox('click', { photo, index })}
      >
        <ImageLoading image={photo} />
      </div>
    ),
    []
  );

  return (
    <>
      <Column alignItems="center" styles={{ gap: 64 }}>
        <GallerySection />
        <CustomerBreadcrumb data={data} />
        <Wrapper className={classNames('u-padding-horizontal', 'u-content')}>
          {data.type === 'IMAGE' ? (
            <Gallery photos={renderData()!} direction="column" margin={8} renderImage={imageRenderer} />
          ) : (
            <ReactPlayer width="100%" height={600} url={data.urlVideo} playing controls />
          )}
        </Wrapper>
      </Column>
      <Space height={36} />
    </>
  );
}
export default MediaDetailPage;
