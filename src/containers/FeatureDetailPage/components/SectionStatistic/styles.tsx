import styled from 'styled-components';

export const IconWrapper = styled.div<{ color: string }>`
  width: 42px;
  height: 42px;

  border-radius: 50%;
  border: 1px solid ${props => props.color};

  display: flex;
  justify-content: center;
  align-items: center;

  flex-shrink: 0;

  svg {
    width: 20px;
    height: 20px;

    path,
    circle {
      fill: ${props => props.color};
    }
  }
`;
