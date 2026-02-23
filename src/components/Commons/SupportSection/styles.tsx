import styled, { keyframes } from 'styled-components';

import { device } from '@src/styled';

export const opacityAnimation = keyframes`
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
`;

export const Wrapper = styled.div`
  width: 100%;
  padding: 32px 18px;

  animation: ${opacityAnimation} 0.4s ease-in-out;

  @media ${device.sm} {
    padding: 36px !important;
  }

  @media ${device.lg} {
    padding: 64px 0px !important;
  }
`;

export const Content = styled.div`
  width: 100%;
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

export const Title = styled.div`
  font-weight: 700;
  font-size: 28px;
  color: ${props => props.theme.colors.text.primary};
  line-height: 40px;
  width: 100%;

  @media ${device.md} {
    text-align: left;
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
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-start;

  img {
    width: 100%;
    object-fit: contain;
  }
`;
