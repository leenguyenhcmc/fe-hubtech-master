import { Tag, Text } from 'farmhub-ui-core';
import styled from 'styled-components';

import { device } from '@src/styled';

export const Wrapper = styled.div<{ height: string }>`
  width: 100%;
  height: fit-content;
  min-height: ${props => props.height};
  background: #1e1919;

  display: flex;
  gap: 36px;
  align-items: center;
  flex-direction: column;

  padding: 48px 18px;

  .actions {
    display: none;
  }

  @media ${device.lg} {
    height: fit-content;
    flex-direction: row;

    padding: 48px 0px;

    .actions {
      display: flex;
    }
  }
`;

export const Content = styled.div`
  width: 100%;
  height: 100%;
`;

export const Image = styled.div`
  flex: 50%;
  @media ${device.xl} {
    flex: 65%;
  }
`;

export const IframeWrapper = styled.div`
  width: 100%;

  border: 2px solid ${props => props.theme.colors.primary.main};
  padding: 12px;

  border-radius: 12px;

  iframe {
    border: 0px;
    border-radius: 6px;
    width: 100%;
    aspect-ratio: 20 / 13;
  }

  @media ${device.md} {
    flex: 40%;
  }

  @media ${device.xl} {
    flex: 40%;
  }
`;

export const Title = styled(Text)`
  font-weight: 700;
  font-size: 20px;
  color: #ffffff;
  line-height: 28px;
  display: inline-block;

  text-align: center;

  text-transform: capitalize;

  @media ${device.md} {
    text-align: center;
    font-size: 32px;
    line-height: 42px;
  }

  @media ${device.xl} {
    font-size: 32px;
    line-height: 42px;
  }
`;

export const Descriptions = styled.div`
  font-size: 2rem;
  width: 100%;
  margin-top: 2rem;
  line-height: 1.8;
  @media ${device.md} {
    text-align: left;
    font-size: 1.8rem;
    margin: 1.2rem 0 0;
    width: 85%;
  }
`;

export const WrapperImgSubMenu = styled.div`
  align-self: center;
  display: flex;
  align-items: center;
  justify-content: flex-start;

  span {
    width: 24px !important;
    height: 24px !important;
    margin-right: 12px !important;

    img {
      border-radius: 50%;
      object-fit: cover;
      border: 1px solid #f5f5f5 !important;
    }
  }
`;

export const WrapperDiv = styled.div`
  cursor: pointer;

  @media ${device.lg} {
    display: flex;

    > div {
      width: 150px;
      height: 40px;

      padding: 0px 12px;

      border: 1px solid #e1e1e1;
      border-radius: 999px;
      justify-content: flex-start;
      align-items: center;
      ali a > {
        display: inline;
      }
    }
    img {
      border-radius: 50%;
    }
    .arrow {
      position: relative;
      top: 2px;
      color: ${props => props.theme.colors.text.secondary};
      width: 20px !important;
      height: 20px !important;
    }
  }
`;
export const WrapperDivMobile = styled.div`
  display: flex;
  align-items: center;
  a {
    color: #595959;
  }
  a:hover {
    color: ${props => props.theme.colors.primary.main};
  }
`;
export const WrapperImg = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;

  img {
    width: 100%;
    object-fit: cover;
  }
`;

export const WrapperVideo = styled.div`
  width: 100%;

  @media ${device.md} {
    width: calc(100% - 160px);
  }
`;

export const CTag = styled(Tag)<{ color: string }>`
  background: none !important;
  padding: 6px 11.5px;
  font-size: 12px;
  color: ${props => props.color};
  border: 1px solid ${props => props.color};

  margin: 0px;

  @media ${device.md} {
    padding: 10px 30px;
    font-size: ${props => props.theme.font.size.sm};
  }
`;
