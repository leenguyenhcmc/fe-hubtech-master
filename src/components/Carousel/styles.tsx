import { Carousel } from 'antd';
import styled from 'styled-components';

import { theme } from '@src/styled';

export const Wrapper = styled(Carousel)<{ marginItem: string }>`
  width: 100% !important;

  padding-bottom: 64px;

  .slick-track {
    width: 100%;
  }

  .slick-dots {
    z-index: 1;
  }

  .slick-slide {
    width: 100%;
    > div {
      width: 100%;
      display: flex;
      justify-content: center;

      width: 100%;

      > div {
        // item
        margin: ${props => props.marginItem};
      }
    }

    .slick-list {
      width: 100%;
    }

    .slick-slide {
      width: 100%;
    }
  }
  .slick-dots.slick-dots-bottom {
    margin: 0px;

    .slick-active {
      button {
        background-color: ${theme.colors.primary.main}; // TODO: update
      }
    }

    li {
      list-style: none;

      width: 1.2rem;
      height: 1.2rem;
      margin: 0 0.4rem;

      button {
        width: 16px;
        height: 16px;
        border-radius: 50% !important;
        background-color: #c4c4c4;

        &::before {
          display: none;
        }
      }
    }
  }
`;
