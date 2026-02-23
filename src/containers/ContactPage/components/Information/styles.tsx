import styled from 'styled-components';

export const Wrapper = styled.div`
  width: 100%;
  padding: 24px;
  background: #ffffff;

  border-radius: 12px;

  position: relative;

  &::before {
    content: ' ';
    width: 100%;
    height: 100%;
    border-radius: 12px;
    background: ${props => props.theme.colors.primary.main};

    opacity: 0.1;
    pointer-events: auto;
    position: absolute;
    top: 0;
    left: 0;
  }
`;
