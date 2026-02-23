import styled from 'styled-components';

export const Wrapper = styled.div<{ iconColor: string; hoverBackground: string }>`
  width: 100%;
  padding: 24px;
  background: #ffffff;

  border-radius: 12px;

  display: flex;
  gap: 12px;

  transition: all 0.4s;

  &:hover {
    box-shadow: 0px 6px 16px rgba(0, 0, 0, 0.1);
  }

  transition: all 0.4s;

  cursor: pointer;

  svg {
    path {
      fill: ${props => props.iconColor};
    }
  }

  box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
`;

export const IconWrapper = styled.div<{ background: string }>`
  width: 64px;
  height: 64px;
  background: ${props => props.background};

  // border-radius: 50%;

  box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);

  display: flex;
  justify-content: center;
  align-items: center;

  flex-shrink: 0;

  overflow: hidden;

  -webkit-clip-path: polygon(50% 0, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%);
  clip-path: polygon(50% 0, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%);

  svg {
    path {
      fill: #ffffff;
    }
  }
`;
