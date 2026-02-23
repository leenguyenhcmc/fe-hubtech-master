import styled from 'styled-components';

import { device } from '@src/styled';

const backgroundDotted = require('@src/assets/background/bg_with_dotted.png');

export const Wrapper = styled.div`
  height: fit-content;
  max-height: fit-content;

  display: flex;
  gap: 36px;
  align-items: center;
  flex-direction: column;

  padding-top: 64px !important;

  .actions {
    display: none;
  }

  @media ${device.lg} {
    height: 100vh;
    max-height: 580px;
    flex-direction: row;

    .actions {
      display: flex;
    }
  }

  background-image: url(${backgroundDotted});
  background-repeat: no-repeat;
  background-size: 480px 480px;
  background-position: center;
`;

export const Image = styled.div`
  flex: 50%;
  @media ${device.xl} {
    flex: 65%;
  }
`;

export const Title = styled.div`
  font-weight: 700;
  font-size: 50px;
  color: ${props => props.theme.colors.text.primary};
  line-height: 1.3;
  width: 100%;

  @media ${device.md} {
    text-align: left;
  }

  @media ${device.xl} {
    width: 95%;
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
  align-self: center;
  display: flex;
  align-items: center;
  justify-content: flex-start;

  img {
    width: 100%;
    object-fit: cover;
  }
`;
