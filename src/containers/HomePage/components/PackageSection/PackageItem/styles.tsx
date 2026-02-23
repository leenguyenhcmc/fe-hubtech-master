import styled from 'styled-components';

export const Wrapper = styled.div`
  width: 100%;
  height: 100%;
  background: #ffffff;

  padding: 12px 6px;

  display: flex;
  align-items: flex-start;

  cursor: pointer;

  &:hover {
    .icon-wrapper {
      transform: translate(0, -12px);
    }
  }
`;

export const IconWrapper = styled.div<{ color: string }>`
  width: 64px;
  height: 64px;
  border-radius: 12px;

  display: flex;
  align-items: center;
  justify-content: center;

  position: relative;

  transition: all 0.2s;

  &::before {
    content: ' ';
    width: 100%;
    height: 100%;
    border-radius: 12px;
    background: ${props => props.color};

    opacity: 0.1;

    position: absolute;
    left: 0;
    top: 0;
    z-index: 1;
  }

  svg {
    width: 32px;
    height: 32px;
  }
`;
