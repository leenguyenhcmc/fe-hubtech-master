import { Collapse } from 'farmhub-ui-core';
import styled from 'styled-components';

import { device } from '@src/styled';

export const Wrapper = styled.div`
  width: 100%;

  display: flex;
  justify-content: center;
`;

export const CCollapse = styled(Collapse)`
  width: 100%;
  padding: 0px;
  background: #ffffff;

  display: flex;
  flex-direction: column;

  gap: 12px;
  border: 0px;

  .ant-collapse-item {
    border: 0px;
    border-radius: 12px !important;
    overflow: hidden !important;

    .ant-collapse-header {
      padding: 24px 24px 12px 24px;
      background: #ffffff;

      svg {
        width: 28px;
        height: 28px;

        path {
          fill: ${props => props.theme.colors.text.secondary};
        }
      }

      > div:first-child {
        display: none;
      }

      &:hover {
        svg {
          path {
            fill: ${props => props.theme.colors.primary.main};
          }
        }

        span {
          color: ${props => props.theme.colors.primary.main};
        }
      }
    }

    .ant-collapse-content {
      border: 0px;
    }

    .ant-collapse-content-box {
      padding: 0px 24px 24px 24px;
    }
  }

  .ant-collapse-item-active {
    box-shadow: 0px 2px 12px rgba(0, 0, 0, 0.1);

    .ant-collapse-header {
      svg {
        path {
          fill: ${props => props.theme.colors.primary.main};
        }
      }

      span {
        color: ${props => props.theme.colors.primary.main};
      }
    }
  }
`;

export const WrapperImage = styled.div<{ background: string }>`
  width: 100%;
  height: auto;
  // aspect-ratio: 1 / 1;
  // background: ${props => props.background ?? props.theme.colors.primary.main};
  // padding: 24px;
  // border-radius: 24px;

  @media ${device.md} {
    height: 580px;
  }

  img {
    width: 100%;
    height: 100%;

    object-fit: contain;
  }
`;
