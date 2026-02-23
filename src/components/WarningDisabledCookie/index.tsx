import React, { useEffect } from 'react';
import styled from 'styled-components';

import { checkIsEnableCookie } from '@src/utils';

import { WarningIcon } from '../Icons';

interface Props {
  isShowHeader: boolean;
}

const WarningDisabledCookie = ({ isShowHeader }: Props) => {
  const [isEnableCookie, setIsEnableCookie] = React.useState(true);

  useEffect(() => {
    setIsEnableCookie(checkIsEnableCookie());
  }, []);

  if (!isEnableCookie) {
    return (
      <Wrapper isShowHeader={isShowHeader}>
        <WarningIcon />
        Vui lòng
        <a
          href="https://www.google.com/search?q=cách bật cookies trên browser"
          target="_blank"
          rel="noopener noreferrer"
        >
          bật cookies
        </a>
        và tải lại trang.
      </Wrapper>
    );
  }

  return null;
};

export default WarningDisabledCookie;

const Wrapper = styled.div<{
  isShowHeader: boolean;
}>`
  position: sticky;
  top: ${props => (props.isShowHeader ? '72px' : '0')}; // 72px = header height
  z-index: 100;

  padding: 10px 10px;
  text-align: center;

  display: flex;
  justify-content: center;
  align-items: center;
  column-gap: 8px;

  background-color: #feffe6;
  a {
    font-weight: bold;
    /* color: ${({ theme }) => theme.colors.text.main}; */
    color: ${p => p.theme.colors.error.dark};
    text-decoration: underline;
  }
`;
