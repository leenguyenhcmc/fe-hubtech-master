import styled from 'styled-components';

export const Wrapper = styled.div<{ iconColor: string; hoverBackground: string }>`
  width: 100%;
  height: 100%;
  padding: 18px;
  background: #ffffff;

  border-radius: 8px;

  display: flex;
  gap: 12px;

  position: relative;

  &:hover {
    &::before {
      content: ' ';
      width: 100%;
      height: 100%;
      border-radius: 12px;
      background: ${props => props.hoverBackground};

      opacity: 0.1;

      position: absolute;
      left: 0;
      top: 0;
      z-index: 1;
    }
  }

  transition: all 0.4s;

  cursor: pointer;

  ${props =>
    props.iconColor == '#39B54A' &&
    `  svg {
      width: 24px;
      height: 24px;
      
      rect,path {
        fill: ${props.iconColor};
      }
    }`}
`;
