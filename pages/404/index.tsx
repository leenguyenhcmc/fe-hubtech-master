// #region Global Imports
import { Result } from 'antd';
import { Button } from 'farmhub-ui-core';
import { NextPage } from 'next';
import Link from 'next/link';
import { useRouter } from 'next/router';
import * as React from 'react';
import styled from 'styled-components';
// #endregion Global Imports

// #region Local Imports
// import { withTranslation } from '@Server/i18n';
// #endregion Local Imports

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

  .ant-result-extra {
    display: flex;
    justify-content: center;
  }
`;

const Custom404: NextPage = () => {
  const router = useRouter();
  const { type, description } = router.query;
  const data =
    type === 'data'
      ? {
          title: 'Data not found',
          subTitle: description || 'Không tìm thấy dữ liệu',
        }
      : {
          title: '404 not found',
          subTitle: description || 'Đường dẫn không hợp lệ',
        };

  return (
    <ErrorContainer>
      <Result
        status="404"
        title={data.title}
        subTitle={data.subTitle}
        extra={[
          <Link href="/">
            <Button key="console" width="fit-content" styles={{ padding: '10px' }}>
              Quay về trang chủ
            </Button>
          </Link>,
        ]}
      />
    </ErrorContainer>
  );
};

export default Custom404;
