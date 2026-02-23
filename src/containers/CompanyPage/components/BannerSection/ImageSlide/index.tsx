import React from 'react';

import ImageSlideItem from '../ImageSlideItem';
import { Wrapper } from './styles';

const employeeData1 = [
  {
    img: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/nguyen_thien_ly_450_450_01.png',
    alt: 'MINH TÂM',
  },
  // {
  //   img: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/pham_danh_duc_450_450_01.png',
  //   alt: 'MINH TÂM',
  // },
  {
    img: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/trinh_nhat_sinh_450_450_01.png',
    alt: 'MINH TÂM',
  },
  {
    img: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/tran_khanh_linh_450_450_01.png',
    alt: 'MINH TÂM',
  },
  {
    img: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/vo_kong_kiet_450_450_01.png',
    alt: 'MINH TÂM',
  },
  {
    img: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/pham_ngoc_son_450_450_01.png',
    alt: 'MINH TÂM',
  },
  {
    img: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/do_cao_huy_450_450_01.png',
    alt: 'MINH TÂM',
  },
];

const employeeData2 = [
  {
    img: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/phan_trong_nhat_450_450_01.png',
    alt: 'MINH TÂM',
  },
  {
    img: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/tran_duc_anh_450_450_01.png',
    alt: 'MINH TÂM',
  },
  {
    img: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/nguyen_tien_trung_450_450_01.png',
    alt: 'MINH TÂM',
  },
  {
    img: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/nguyen_van_linh_450_450_01.png',
    alt: 'MINH TÂM',
  },
  {
    img: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/nguyen_uyen_450_450_01.png',
    alt: 'MINH TÂM',
  },
  {
    img: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/tran_thi_ly_450_450_01.png',
    alt: 'MINH TÂM',
  },
  {
    img: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/le_nguyen_khang_450_450_01.png',
    alt: 'MINH TÂM',
  },
];

const employeeData3 = [
  {
    img: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/duong_my_thuy_450_450_01.png',
    alt: 'MINH TÂM',
  },
  {
    img: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/shinohara_ai_450_450_01.png',
    alt: 'MINH TÂM',
  },
  {
    img: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/doan_thi_thuyen_trang_450_450_01.png',
    alt: 'MINH TÂM',
  },
  {
    img: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/nguyen_phuong_anh_truc_450_450_01.png',
    alt: 'MINH TÂM',
  },
  {
    img: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/vo_thi_ngoc_anh_450_450_01.png',
    alt: 'MINH TÂM',
  },
  {
    img: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/ngo_thi_quy_450_450_01.png',
    alt: 'MINH TÂM',
  },
  {
    img: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/le_thi_thuy_na_450_450_01.png',
    alt: 'MINH TÂM',
  },
];

const ImageSlide = () => (
  <Wrapper>
    <ImageSlideItem data={employeeData1} lineNumber={1} amountChild={6} />
    <ImageSlideItem data={employeeData2} lineNumber={1} amountChild={6} position="right" />
    <ImageSlideItem data={employeeData3} lineNumber={1} amountChild={6} />
  </Wrapper>
);

export default ImageSlide;
