import styled from 'styled-components';

export const IconWrapper = styled.div<{ color: string }>`
  width: 42px;
  height: 42px;

  border-radius: 50%;
  border: 2px solid ${props => props.color};

  display: flex;
  justify-content: center;
  align-items: center;

  svg {
    path {
      fill: ${props => props.color};
    }
  }
`;
