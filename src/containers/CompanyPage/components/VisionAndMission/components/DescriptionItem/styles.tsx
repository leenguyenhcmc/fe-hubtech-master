import styled from 'styled-components';

import { device } from '@src/styled';

export const Wrapper = styled.div`
  display: flex;
  .dot {
    width: 1.2rem;
    height: 1.2rem;
    background: #39b54a;
    flex-shrink: 0;
    border-radius: 50%;
    margin-top: 1.2rem;
    margin-right: 0.8rem;
  }

  .description {
    color: ${props => props.theme.colors.text.primary};
    font-size: 2rem;
    line-height: 2;
    margin-bottom: 1.2rem;

    @media ${device.md} {
      font-size: 1.8rem;
    }
  }
`;
