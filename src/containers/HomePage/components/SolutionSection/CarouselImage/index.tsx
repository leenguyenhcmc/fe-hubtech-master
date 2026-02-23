import { Button, Column, Row, Space } from 'farmhub-ui-core';
import React from 'react';

import { LeftArrowOutlineIcon, RightArrowOutlineIcon } from '@src/components/Icons';

import { CCarousel, NextButton, PrevButton, Image, ImageWrapper, ButtonWrapper, DescriptionWrapper } from './styles';

type CarouselImageProps = {
  data: any;
};

const CarouselImage = ({ data }: CarouselImageProps) => {
  const [currentPage, setCurrentPage] = React.useState(0);

  const handleNext = () => {
    setCurrentPage((prevState: any) => prevState + 1);
  };

  const handlePrev = () => {
    setCurrentPage((prevState: any) => prevState - 1);
  };

  const handleChangePage = (val: number) => {
    setCurrentPage(val);
  };

  return (
    <>
      {currentPage > 0 && (
        <PrevButton onClick={handlePrev}>
          <LeftArrowOutlineIcon />
        </PrevButton>
      )}
      <Column width="100%">
        <Row justifyContent="center">
          <ImageWrapper>
            <Image src={data[currentPage].image} />
          </ImageWrapper>
        </Row>
        <DescriptionWrapper styles={{ textAlign: 'center' }}>{data[currentPage].description}</DescriptionWrapper>
      </Column>

      <Space height={36} />
      <ButtonWrapper>
        <Row justifyContent="center" styles={{ gap: 12, flexWrap: 'wrap' }}>
          {data.map((item: any, index: number) => (
            <Button ghost={currentPage != index} height="42px" onClick={() => handleChangePage(index)}>
              {item.title}
            </Button>
          ))}
        </Row>
      </ButtonWrapper>

      {data.length - 1 > currentPage && (
        <NextButton onClick={handleNext}>
          <RightArrowOutlineIcon />
        </NextButton>
      )}
    </>
  );
};

export default CarouselImage;
