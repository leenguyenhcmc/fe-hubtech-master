import styled from 'styled-components';

export const Wrapper = styled.div<{ iconColor: string; hoverBackground: string }>`
  width: 100%;
  padding: 14px 18px;
  background: #ffffff;

  border-radius: 8px;

  display: flex;
  align-items: center;
  gap: 12px;

  transition: all 0.4s;

  cursor: pointer;

  svg {
    path {
      fill: ${props => props.iconColor};
    }
  }
`;

export const IconWrapper = styled.div<{ iconColor: string }>`
  width: 42px;
  height: 42px;
  background: ${props => props.iconColor};

  border-radius: 12px;

  display: flex;
  justify-content: center;
  align-items: center;

  flex-shrink: 0;

  svg {
    width: 20px;
    height: 20px;

    path {
      fill: #ffffff;
    }
  }
`;
