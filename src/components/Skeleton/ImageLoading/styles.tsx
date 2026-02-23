import styled from 'styled-components';

export const Wrapper = styled.div<{ width: any; height: any }>`
  width: ${props => props.width}px;
  height: ${props => props.height}px;
  background-color: #f6f6f6;
  background-size: cover;
  background-repeat: no-repeat;
  position: relative;
  overflow: hidden;

  margin: 8px;
  border-radius: 8px;

  img {
    position: absolute;
    opacity: 1;
    top: 0;
    left: 0;
    width: 100%;
    transition: opacity 1s linear;

    cursor: pointer;

    &.image__loaded {
      opacity: 1 !important;
    }
  }

  .image__loading {
    filter: blur(120px);
    transform: scale(1);
  }
`;
