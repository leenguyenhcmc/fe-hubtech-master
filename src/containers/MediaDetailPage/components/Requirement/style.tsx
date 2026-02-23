import styled from 'styled-components';

export const Wrapper = styled.div`
  li {
    line-height: 36px;
    list-style: none;
    position: relative;
    font-size: 13px !important;

    &::after {
      content: ' ';
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: ${props => props.theme.colors.primary.main};
      position: absolute;
      top: 12px;
      left: -24px;
      z-index: 1;
    }
  }
`;
