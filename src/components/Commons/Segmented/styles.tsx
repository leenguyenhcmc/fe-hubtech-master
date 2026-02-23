import styled from 'styled-components';

export const Wrapper = styled.div`
  width: 100%;
  height: 64px;
  // background: #ffffff;

  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
`;

export const Content = styled.div<{ position: string }>`
  width: 100%;
  max-width: 1200px;
  height: 100%;
  // background: #ffffff;

  display: flex;
  justify-content: ${props => (props.position == 'center' ? 'center' : 'flex-start')};
  gap: 24px;

  ul {
    height: 100%;
    display: flex;
    position: relative;

    overflow: auto;

    ::-webkit-scrollbar {
      display: none;
    }

    li {
      list-style: none;
      padding: 12px 0px;

      flex-shrink: 0;

      button {
        height: 100%;
        background: none;
        border: none;
        outline: none;
        padding: 0px 18px;

        display: block;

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
    }

    .bottom-segmented {
      width: 42px;
      height: 6px;
      background: ${props => props.theme.colors.primary.main};

      border-radius: 999px;

      transition: all 0.3s ease-in-out;

      position: absolute;
      bottom: 0;
      left: 0;
      z-index: 2;
    }
  }

  z-index: 2;
`;

export const ChildMenuWrapper = styled.div<{ hasSubMenu: boolean }>`
  width: 100%;
  background: #ffffff;

  padding-top: 64px;

  position: absolute;
  top: 0px;
  left: 0px;

  display: flex;
  justify-content: center;

  opacity: 0;
  transform: translate(0px, -100%);

  transition: all 0.3s ease-in-out;
  box-shadow: ${props => (props.hasSubMenu ? '0px 6px 25px rgba(0, 0, 0, 0.1)' : 'none')};

  z-index: 1;
`;

export const ChildMenu = styled.div<{ hasSubMenu: boolean }>`
  width: 100%;
  max-width: 1200px;

  background: #FFFFF;
  opacity: 0;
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
