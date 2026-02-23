import styled from 'styled-components';

const backgroundDotted = require('@src/assets/background/bg_with_dotted.png');

export const Wrapper = styled.div`
  width: 100%;
  position: relative;

  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const BackgroundImage = styled.div`
  width: 100%;

  background-color: #fff;
  background-image: url(${backgroundDotted});
  background-repeat: no-repeat;
  background-size: center;

  aspect-ratio: 1 / 1;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;

    transition: all 0.4s;
    cursor: pointer;

    &:hover {
      transform: scale(1.1);
    }
  }
`;
