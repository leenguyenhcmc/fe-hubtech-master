import styled from 'styled-components';

export const Wrapper = styled.div<{ iconColor: string; hoverBackground: string }>`
  width: 100%;
  padding: 18px;
  background: ${props => props.hoverBackground};

  border-radius: 12px;

  display: flex;
  gap: 12px;

  transition: all 0.4s;

  cursor: pointer;

  svg {
    path {
      fill: ${props => props.iconColor};
    }
  }
`;

export const IconWrapper = styled.div<{ background: string }>`
  width: 48px;
  height: 48px;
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
    width: 24px;
    height: 24px;

    path {
      fill: #ffffff;
    }
  }
`;
