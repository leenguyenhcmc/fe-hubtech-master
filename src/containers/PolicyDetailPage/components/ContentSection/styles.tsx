import { Anchor, Col, Row } from 'antd';
import styled from 'styled-components';

export const Wrapper = styled.div`
  background: ${p => p.theme.colors.white};
  display: flex;
  flex-direction: column;
  padding-top: 64px;
  padding-bottom: 64px;

  & .main-content-policy {
    padding: 0 !important;

    * {
      font-family: ${p => p.theme.font.family} !important;
      color: ${props => props.theme.colors.text.primary};
    }

    p,
    span {
      font-size: ${p => p.theme.font.size.xs} !important;
      font-weight: 500 !important;
    }
  }

  // & #container {
  //   display: content;
  // }

  @media screen and (min-width: 992px) {
    & #container {
      display: flex;
    }

    & .main-content-policy {
      padding-left: 30px !important;
    }

    & img {
      max-width: 900px;
    }
  }

  @media screen and (max-width: 540px) {
    p {
      padding-left: 0px !important;
    }

    & img {
      max-width: 475px;
    }

    p,
    span {
      font-weight: 400 !important;
    }

    h2,
    h3 {
      p,
      span {
        font-weight: 500;
      }
    }

    p,
    h3 {
      padding-left: 0px !important;
    }
  }

  @media screen and (max-width: 375px) {
    & img {
      max-width: 220px;
    }
  }

  @media screen and (min-width: 375px) {
    & img {
      max-width: 300px;
    }
  }

  @media screen and (min-width: 540px) {
    & img {
      max-width: 475px;
    }
  }

  @media screen and (min-width: 650px) {
    & img {
      max-width: 600px;
    }
  }
`;

export const CCol = styled(Col)`
  padding: 0px !important;
`;

export const FileDownload = styled.div`
  cursor: pointer;
  border: 1px solid #e1e1e1;
  border-radius: 12px;
  max-width: 313px;
  height: 64px;
  margin: 0;
  background-color: #ffffff;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const TextPDF = styled.div`
  display: flex;
  padding-left: 14px;
  align-items: center;
  font-weight: 600;
  font-size: 13px;
  height: 100%;
  white-space: nowrap;
`;
export const DownloadBorder = styled.div`
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding-right: 18px;
`;
export const IconDownload = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const CAnchor = styled(Anchor)`
  & .ant-anchor-link-title {
    margin-bottom: 0px !important;
    font-weight: ${p => p.theme.font.weight.medium} !important;
    color: ${p => p.theme.colors.text.primary};
    white-space: unset;
    line-height: 26px;
  }

  & .ant-anchor-link {
    padding: 10px 0px 0px 10px !important;
  }
  & .ant-anchor-link:first-child {
    padding-top: 5px !important;
  }
`;

export const AnchorStyle = styled.div`
  position: sticky;
  .anchor-sub {
    // padding-top: 10px;
    // padding-bottom: 0px;
    a {
      color: ${p => p.theme.colors.text.secondary};
    }
  }
  a {
    font-size: 13px;
    &:hover {
      color: #595959;
    }
  }

  & .ant-anchor-link-title-active {
    color: #39b54a !important;
  }
`;
