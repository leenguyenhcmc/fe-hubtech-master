import styled, { keyframes } from 'styled-components';

const translateLeftAnimation = keyframes`
  0% { transform: translate(0px, 0px) }
  100% { transform: translate(-100%, 0px) }
`;

const translateRightAnimation = keyframes`
  0% { transform: translate(-100%, 0px) }
  100% { transform: translate(0px, 0px) }
`;

export const Wrapper = styled.div<{ amountChild: number; position: string }>`
  width: 100%;

  .content {
    padding-top: 48px;
    padding-bottom: 48px;
  }

  .title {
    color: #ffffff;
  }

  .images-wrapper {
    width: 100%;
    display: flex;
    flex-wrap: nowrap;
    overflow: hidden;

    .animation-wrapper {
      flex-shrink: 0;

      -webkit-animation-name: ${props => (props.position == 'left' ? translateLeftAnimation : translateRightAnimation)};
      -webkit-animation-duration: 48s;
      -webkit-animation-delay: 0ms;
      -webkit-animation-fill-mode: forwards;
      -webkit-animation-timing-function: linear;
      -webkit-animation-iteration-count: infinite;
      -webkit-transform-origin: 0 0;
    }

    .animation-wrapper-fake {
      flex-shrink: 0;
      -webkit-animation-name: ${props => (props.position == 'left' ? translateLeftAnimation : translateRightAnimation)};
      -webkit-animation-duration: 48s;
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

      &:not(:first-child) {
        margin-top: 24px;
      }

      .img-wrapper {
        width: 120px;
        height: 120px;

        display: flex;
        justify-content: center;
        align-items: center;

        flex-shrink: 0;

        padding: 3px;

        img {
          background: #d9d9d9;
          width: 100% !important;
          height: 100% !important;
          object-fit: cover;

          // filter: grayscale(1);

          &:hover {
            filter: none;
          }
        }
      }
    }
  }
`;
