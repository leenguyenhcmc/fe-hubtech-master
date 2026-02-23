import styled, { keyframes } from 'styled-components';

export const Wrapper = styled.div`
  width: fit-content;
  flex-shrink: 0;
`;

const rotate = keyframes`
{
  0% {
    visibility: visible;
    transform: rotate(-90deg);
  }
  100% {
    transform: rotate(270deg);
    visibility: hidden;
  }
}

`;

export const ImageWrapper = styled.div`
  width: 100%;
  aspect-ratio: 1 / 1;
  background: linear-gradient(180deg, #a1e08b 0%, #259953 100%);
  border-radius: 12px;

  box-shadow: 4px 4px 0px #0f6631;
  overflow: hidden;

  cursor: pointer;

  display: flex;
  justify-content: center;
  align-item: center;

  transition: all 0.4s;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;

    // filter: grayscale(100%);

    z-index: 10;
  }

  &:hover {
    img {
      filter: none;
    }

    &::before {
      animation: ${rotate} 0.6s linear;
    }
  }

  max-width: 250px;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    width: 100%;
    height: 50%;

    top: 25%;
    right: 50%;

    transform: translate(0%, 0px);
    transform-origin: center right;

    visibility: hidden;
    background: linear-gradient(180deg, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0) 100%);

    // animation: ${rotate} 1s linear infinite;
  }

  &::after {
    content: '';
    position: absolute;
    inset: 4px;
    border-radius: 12px;
    background: conic-gradient(
      from 79.29deg at 51.11% 55.56%,
      #39b54a -31.41deg,
      #25aa95 21.64deg,
      #4385f5 115.55deg,
      #ff0000 190.21deg,
      #faaf30 267.71deg,
      #39b54a 328.59deg,
      #25aa95 381.64deg
    );
  }
`;
