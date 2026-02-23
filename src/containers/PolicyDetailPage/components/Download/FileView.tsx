/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
/* eslint-disable @typescript-eslint/explicit-function-return-type */
import React from 'react';

const FileViewer = require('react-file-viewer');

interface Props {
  path: string;
  type: string;
}

function FileView({ path, type }: Props) {
  return <FileViewer fileType={type} filePath={path} />;
}

export default FileView;
