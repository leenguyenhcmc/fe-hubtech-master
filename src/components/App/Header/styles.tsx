import styled from 'styled-components';

import { device } from '@src/styled';

export const Wrapper = styled.div`
  width: 100%;
  height: 64px;
  background: #ffffff;

  display: flex;
  justify-content: center;
  align-items: center;
  position: sticky;
  top: 0;
  left: 0;
  z-index: 10;

  @media ${device.md} {
    height: 64px;

    .ant-dropdown-placement-bottomCenter {
      top: 63px !important;

      .ant-dropdown-menu {
        padding: 4px;
      }
    }
  }
`;

export const Content = styled.div`
  width: 100%;
  max-width: 1240px;
  height: 100%;
  // background: #ffffff;

  justify-content: space-between;

  display: flex;
  gap: 24px;

  padding: 0px 18px;

  ul {
    height: 100%;
    display: flex;
    position: relative;

    #bottom-rec {
      visibility: hidden;
    }

    &:hover {
      #bottom-rec {
        visibility: visible;
      }
    }

    li {
      list-style: none;

      button {
        height: 100%;
        background: none;
        border: none;
        outline: none;
        padding: 0px 18px;
        border-bottom: 2px solid #ffffff;

        font-weight: ${props => props.theme.font.weight.bold};

        transition: all 0.4s;

        cursor: pointer;

        svg {
          // transition: all 0.4s;

          path {
            fill: ${props => props.theme.colors.text.primary};
          }
        }

        &:hover {
          svg {
            transform: rotate(-180deg);
          }
        }
      }

      z-index: 2;
    }

    #bottom-rec {
      width: 100px;
      height: 2px;
      background: ${props => props.theme.colors.primary.main};

      border-radius: 999px;

      transition: all 0.3s ease-in-out;

      position: absolute;
      bottom: 2px;
      left: 0px;
      z-index: 0;
    }
  }

  z-index: 2;

  @media ${device.md} {
    justify-content: space-between;
  }
`;

export const ChildMenuWrapper = styled.div<{ hasSubMenu: boolean }>`
  width: 100%;
  background: #ffffff;

  padding-top: 64px;

  position: absolute;
  top: 0px;
  left: 0px;

  display: none;
  justify-content: center;

  opacity: 0;
  transform: translate(0px, -100%);

  transition: all 0.3s ease-in-out;
  box-shadow: ${props => (props.hasSubMenu ? '0px 6px 25px rgba(0, 0, 0, 0.1)' : 'none')};

  z-index: 1;

  @media ${device.md} {
    display: flex;
  }
`;

export const ChildMenu = styled.div<{ hasSubMenu: boolean }>`
  width: 100%;
  max-width: 964px;

  background: #FFFFF;
  opacity: 0;

  border-top: 1px solid #ffffff;

  ${props => props.hasSubMenu && 'border-top: 1px solid #f1f1f1;'}
`;

export const Li = styled.li``;

export const Brand = styled.div`
  align-self: center;
  display: flex;
  align-items: center;

  cursor: pointer;
  img {
    height: 42px !important;
  }
`;

export const MobileWrapper = styled.div`
  width: fit-content;

  display: flex;
  align-items: center;
  justify-content: center;

  gap: 12px;

  @media ${device.lg} {
    display: none;
  }
`;

export const MenuButton = styled.div`
  width: fit-content;

  display: flex;
  align-items: center;
  justify-content: center;

  @media ${device.lg} {
    display: none;
  }
`;

export const CMenu = styled.div`
  height: 100%;
  display: none;

  @media ${device.lg} {
    display: flex;
  }
`;

export const AccountWrapper = styled.div`
  display: none;

  height: 100%;
  align-items: center;

  @media ${device.lg} {
    display: flex;
  }
`;

export const GroupMenuWrapper = styled.div`
  width: 100%;

  display: flex;
  flex-direction: column;
  gap: 12px;
`;
