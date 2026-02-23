import styled from 'styled-components';

import { device } from '@src/styled';

export const Wrapper = styled.div`
  width: 100%;
`;

export const Menu = styled.div`
  width: 100%;
  background: #031f08;

  display: flex;
  justify-content: center;
`;

export const Content = styled.div`
  padding-top: 64px !important;
  padding-bottom: 64px !important;

  li {
    list-style: none;

    padding: 8px 0px;

    a {
      color: #fafafa;
      font-weight: 500;
    }
  }
`;

export const Contact = styled.div`
  width: 100%;
  background: #031f08;

  display: flex;
  justify-content: center;
  border-top: 1px solid #595959;

  ul {
    display: flex;

    li {
      list-style: none;

      padding: 12px 12px;

      color: #fafafa;
      font-weight: 500;

      a {
        color: #fafafa;
        font-weight: 500;
        text-decoration: underline;
        text-underline-offset: 3px;
      }
    }
  }

  @media ${device.md} {
    li {
      padding: 12px 36px;
    }
  }
`;

export const Brand = styled.div`
  display: flex;
  justify-content: flex-start;

  cursor: pointer;

  img {
    height: 42px !important;
  }
`;

export const Information = styled.div`
  width: 100%;
  background: #021706;

  display: flex;
  justify-content: center;
`;

export const Li = styled.li`
  cursor: pointer;
  color: #f3ffe7;

  font-weight: ${props => props.theme.font.weight.medium};
  font-size: ${props => props.theme.font.size.xxs};

  &:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  @media ${device.md} {
    font-size: ${props => props.theme.font.size.xs};
  }
`;
