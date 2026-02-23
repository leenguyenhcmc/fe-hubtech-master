/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
/* eslint-disable @typescript-eslint/explicit-function-return-type */
import dynamic from 'next/dynamic';
import React from 'react';

import { CModal, Content } from './styles';

// eslint-disable-next-line no-return-await
const FileViewer = dynamic(import('./FileView'), { ssr: false });

interface Props {
  path: string;
  isModalVisible?: boolean;
  handleOk?: VoidFunction;
  handleCancel?: VoidFunction;
  type: string;
}

function PolicyModal({ path, isModalVisible, handleOk, handleCancel, type }: Props) {
  return (
    <CModal centered title="Chính sách bán hàng" visible={isModalVisible} onOk={handleOk} onCancel={handleCancel}>
      <Content>
        <FileViewer path={path} type={type} />
      </Content>
    </CModal>
  );
}

export default PolicyModal;
