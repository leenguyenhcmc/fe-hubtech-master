import styled from 'styled-components';

export const Wrapper = styled.div`
  width: fit-content;
  height: fit-content;
  background: #ffffff;

  display: flex;
  align-items: flex-start;

  position: relative;

  cursor: pointer;
`;

export const IconWrapper = styled.div<{ selected: boolean }>`
  width: 64px;
  height: 64px;
  border-radius: 12px;

  border: 1px solid ${props => (props.selected ? props.theme.colors.primary.main : '#efefef')};

  display: flex;
  align-items: center;
  justify-content: center;

  position: relative;

  transition: all 0.2s;

  svg {
    width: 28px;
    height: 28px;
  }
`;

export const CheckWrapper = styled.div`
  width: 18px;
  height: 18px;
  background: #ffffff;
  border-radius: 50%;

  position: absolute;
  top: 0;
  right: 0;

  transform: translate(25%, -25%);

  z-index: 1;
`;
