import { Text } from 'farmhub-ui-core';
import styled from 'styled-components';

import { device } from '@src/styled';

export const Wrapper = styled.div<{ urlImage: string }>`
  width: 100%;
  position: relative;
  background-image: url(${p => p.urlImage});
  background-repeat: no-repeat;
  min-height: 386px;

  display: flex;
  flex-direction: column;
  align-items: center;

  &:after {
    content: ' ';
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.25);

    position: absolute;
    top: 0;
    left: 0;
  }

  .content {
    width: 100%;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 1;

    display: flex;
    flex-direction: column;
    align-items: center;

    text-align: center;
    color: #ffffff;

    .icon-heart {
      display: flex;
      justify-content: center;
      align-items: center;
      margin: 0.8rem 0;
    }
  }

  @media ${device.md} {
    background-image: url(${p => p.urlImage});
    background-size: cover;
    height: unset;
    min-height: 386px;
    background-position: center;
    display: flex;
    flex-direction: column;
    align-items: center;

    .content {
      width: fit-content;
      left: 50%;
      transform: translate(-50%, -80%);
      padding: 0;

      display: flex;
      justify-content: center;
      align-items: center;
      .icon-heart {
        display: block;
        margin: 1.6rem;
      }
    }
  }
`;

export const Title = styled(Text)`
  color: #ffffff;
  font-weight: 700 !ỉmportant;
`;

export const Description = styled(Text)`
  color: #ffffff;
`;
