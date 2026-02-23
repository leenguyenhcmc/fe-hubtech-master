import styled, { keyframes } from 'styled-components';

import { device } from '@src/styled';

const Heading = keyframes`
  0% { transform: translate(0px, 0px) }
  100% { transform: translate(-100%, 0px) }
`;

export const Wrapper = styled.div<{ amountChild: number }>`
  width: 100%;

  .title {
    color: ${props => props.theme.colors.primary.dark};
  }

  .images-wrapper {
    width: 100%;
    display: flex;
    flex-wrap: nowrap;

    overflow: hidden;

    position: relative;

    &::before {
      content: ' ';
      height: 100%;
      width: 100px;
      background: linear-gradient(to right, rgba(255, 255, 255, 1), rgba(255, 255, 255, 0));

      position: absolute;
      top: 0;
      left: 0;
      z-index: 1;

      @media ${device.md} {
        width: 160px;
      }
    }

    &::after {
      content: ' ';
      height: 100%;
      width: 100px;
      background: linear-gradient(to right, rgba(255, 255, 255, 0), rgba(255, 255, 255, 1));

      position: absolute;
      top: 0;
      right: 0;
      z-index: 1;

      @media ${device.md} {
        width: 160px;
      }
    }

    .animation-wrapper {
      flex-shrink: 0;

      -webkit-animation-name: ${Heading};
      -webkit-animation-duration: 24s;
      -webkit-animation-delay: 0ms;
      -webkit-animation-fill-mode: forwards;
      -webkit-animation-timing-function: linear;
      -webkit-animation-iteration-count: infinite;
      -webkit-transform-origin: 0 0;
    }

    .animation-wrapper-fake {
      flex-shrink: 0;

      -webkit-animation-name: ${Heading};
      -webkit-animation-duration: 24s;
      -webkit-animation-delay: 0ms;
      -webkit-animation-fill-mode: forwards;
      -webkit-animation-timing-function: linear;
      -webkit-animation-iteration-count: infinite;
      -webkit-transform-origin: 0 0;
    }

    .images {
      width: max-content;
      display: flex;
      flex-wrap: nowrap;
      padding: 12px 0px;

      &:not(:first-child) {
        margin-top: 24px;
      }

      .img-wrapper {
        width: 164px !important;
        display: flex;
        justify-content: center;
        align-items: center;

        margin-right: 36px;

        border-radius: 12px;
        padding: 12px 18px;
        flex-shrink: 0;
        box-shadow: 0px 2px 12px rgba(0, 0, 0, 0.05);

        img {
          width: 100% !important;
          height: 64px !important;
          object-fit: contain;

          &:hover {
            filter: none;
          }
        }
      }
    }
  }
`;
