import { ButtonShape } from 'farmhub-ui-core';
import * as React from 'react';

import { useAppSelector } from '@src/app';
import { selectAppDevice } from '@src/slice';
import { DEFAULT_WIDTH_AS_NUMBER, DEVICES } from '@src/utils';

import Action from '../Action';
import { LeftArrowOutlineIcon, RightArrowOutlineIcon } from '../Icons';
import { ButtonWrapper, IconButtonStyles, ScrollWrapper, SlideShowWrapper, Wrapper } from './styles';

const SlideShow = ({
  children,
  width = DEFAULT_WIDTH_AS_NUMBER,
  spaceScroll = width,
  background = '#fff',
  spacing = 0,
  padding = 0,
  wrapperPadding,
  initItem,
  disabled = false,
}: SlideShowProps): JSX.Element => {
  const refSlide = React.useRef<HTMLDivElement>(null);
  const refPrev = React.useRef<HTMLDivElement>(null);
  const refNext = React.useRef<HTMLDivElement>(null);
  const refDiv = React.useRef<HTMLDivElement>(null);
  const [slideShowWidth, setSlideShowWidth] = React.useState<number>(width);
  const [slideShowSpaceScroll, setSlideShowSpaceScroll] = React.useState<number>(spaceScroll);
  const appDevice = useAppSelector(selectAppDevice);

  const changeWidth = () => {
    setSlideShowWidth(refDiv.current ? refDiv.current.offsetWidth : DEFAULT_WIDTH_AS_NUMBER);
    setSlideShowSpaceScroll(refDiv.current ? refDiv.current.offsetWidth : DEFAULT_WIDTH_AS_NUMBER);
  };

  React.useLayoutEffect(() => {
    if (width === DEFAULT_WIDTH_AS_NUMBER) {
      changeWidth();
    }
  }, [width]);

  React.useLayoutEffect(() => {
    window.addEventListener('resize', changeWidth);
    return () => window.removeEventListener('resize', changeWidth);
  }, []);

  React.useEffect(() => {
    setTimeout(() => {
      if (refPrev.current && refNext.current && refSlide.current) {
        if (refSlide.current?.scrollWidth <= slideShowWidth) {
          refNext.current.style.display = 'none';
        } else {
          refNext.current.style.display = 'flex';
        }

        refPrev.current.style.display = 'none';
      }
    }, 500);
  }, [slideShowWidth, refSlide.current?.scrollWidth, initItem]);

  const nextSlide = () => {
    if (
      refNext.current &&
      refSlide.current &&
      refSlide.current.scrollLeft + 2 * slideShowSpaceScroll + 12 + spacing >= refSlide.current.scrollWidth
    ) {
      refNext.current.style.display = 'none';
    }

    if (refSlide.current) {
      refSlide.current.scroll({
        top: 0,
        left: refSlide.current.scrollLeft + slideShowSpaceScroll + spacing,
        behavior: 'smooth',
      });
    }

    if (refPrev.current) {
      refPrev.current.style.display = 'flex';
    }
  };

  const prevSlide = () => {
    if (refPrev.current && refSlide.current && refSlide.current.scrollLeft - (slideShowSpaceScroll + spacing) <= 0) {
      refPrev.current.style.display = 'none';
    }

    if (refSlide.current) {
      refSlide.current.scroll({
        top: 0,
        left: refSlide.current.scrollLeft - (slideShowSpaceScroll + spacing),
        behavior: 'smooth',
      });
    }

    if (refNext.current) {
      refNext.current.style.display = 'flex';
    }
  };

  return (
    <>
      <ScrollWrapper
        justifyContent="center"
        ref={refDiv}
        onTouchStart={e => {
          e.stopPropagation();
        }}
        onTouchEnd={e => {
          e.stopPropagation();
        }}
        onTouchMove={e => {
          e.stopPropagation();
        }}
      >
        <Wrapper width={slideShowWidth - padding}>
          <SlideShowWrapper ref={refSlide} background={background} padding={wrapperPadding}>
            {children}
          </SlideShowWrapper>
          {!disabled && appDevice.device == DEVICES.DESKTOP && (
            <>
              <ButtonWrapper className="prev-button" ref={refPrev} type="PREV">
                <Action
                  onClick={prevSlide}
                  buttonProps={{
                    shape: ButtonShape.Circle,
                    icon: { children: <LeftArrowOutlineIcon width="12" /> },
                    width: '36px',
                    height: '36px',
                    styles: IconButtonStyles,
                  }}
                />
              </ButtonWrapper>
              <ButtonWrapper className="next-button" ref={refNext} type="NEXT">
                <Action
                  onClick={nextSlide}
                  buttonProps={{
                    shape: ButtonShape.Circle,
                    icon: { children: <RightArrowOutlineIcon width="12" /> },
                    width: '36px',
                    height: '36px',
                    styles: IconButtonStyles,
                  }}
                />
              </ButtonWrapper>
            </>
          )}
        </Wrapper>
      </ScrollWrapper>
    </>
  );
};

export default SlideShow;

export interface SlideShowProps {
  width?: number;
  spaceScroll?: number;
  spacing: number;
  background?: string;
  initItem?: string;
  wrapperPadding?: string;
  padding?: number;
  disabled?: boolean;
  children: React.ReactNode | React.ReactNode[];
}
