// #region Global Imports
import { Button, Result } from 'antd';
import { NextPage } from 'next';
import { WithTranslation } from 'next-i18next';
import Link from 'next/link';
import * as React from 'react';
import styled from 'styled-components';
// #endregion Global Imports

// #region Interface Imports
// #endregion Interface Imports

const ErrorContainer = styled.div`
  width: 100%;
  background-color: white;
  display: flex;
  flex-direction: column;
  flex: 1 1 100%;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
`;

const Error: NextPage<ErrorProps, ErrorInitialProps> = ({ statusCode }) => (
  <ErrorContainer>
    {/* <TopText>{t('common:NotFound')}</TopText> */}
    <Result
      status={`${statusCode}` as any}
      title={`Mã lỗi: ${statusCode}`}
      subTitle="Có gì đó không ổn, vui lòng kiểm tra lại"
      extra={[
        <Link href="/">
          <Button type="primary" key="console">
            Quay về trang chủ
          </Button>
        </Link>,
      ]}
    />
    ,
  </ErrorContainer>
);

Error.getInitialProps = async ({ res, err }) => {
  let statusCode;

  if (res) {
    ({ statusCode } = res);
  } else if (err) {
    ({ statusCode } = err);
  }

  return {
    namespacesRequired: ['common'],
    statusCode,
  };
};

export default Error;

interface ErrorProps extends WithTranslation {
  statusCode?: number;
}

interface ErrorInitialProps {
  namespacesRequired: string[];
}
