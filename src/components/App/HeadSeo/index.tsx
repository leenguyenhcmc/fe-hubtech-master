import Head from 'next/head';

import { env } from '@src/env';
import { DEFAULT_SEO, DEFAULT_WEBSITE_NAME } from '@src/utils';

interface HeadSeoProps {
  title: string;
  description: string;
  icon: string;
  canonicalUrl: string;
  ogTwitterImage: string;
  ogType: string;
  ogImageUrl: string;
  site: string;
  siteName: string;
  keywords?: string;
  children?: React.ReactNode;
}

const HeadSeo = ({
  title,
  description,
  icon,
  canonicalUrl,
  ogTwitterImage,
  ogImageUrl,
  ogType,
  site,
  siteName,
  keywords = 'Chuyển Đối Số, Chính Quyền, Hợp Tác Xã, Doanh Nghiệp, Truy xuất nguồn gốc, Quản lý sản xuất, Quản lý bán hàng, Vận hành kho tổng',
  children,
}: HeadSeoProps): JSX.Element => (
  <Head>
    <title>{title && title.length > 0 ? title : DEFAULT_SEO.title}</title>
    <meta name="author" content="HUBTECH" />
    <meta name="keywords" content={keywords} />
    <meta name="description" content={description && description.length > 0 ? description : DEFAULT_SEO.description} />
    <link rel="canonical" href={canonicalUrl} />
    <link rel="icon" href={icon && icon.length > 0 ? icon : DEFAULT_SEO.icon} />

    <meta name="apple-mobile-web-app-capable" content="no" />
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
    <meta name="apple-touch-fullscreen" content="no" />
    <meta name="mobile-web-app-capable" content="no" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1.0, maximum-scale=1.0,user-scalable=0,viewport-fit=cover"
    />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:site" content={site ?? env.hubtech.hubtechWebApp} />
    <meta name="twitter:title" content={title && title.length > 0 ? title : DEFAULT_SEO.title} />
    <meta
      name="twitter:description"
      content={description && description.length > 0 ? description : DEFAULT_SEO.description}
    />
    <meta
      name="twitter:image"
      content={ogTwitterImage && ogTwitterImage.length > 0 ? ogTwitterImage : DEFAULT_SEO.ogTwitterImage}
    />
    <meta property="og:locale" content="vi_VN" />
    <meta property="og:site_name" content={siteName ?? DEFAULT_WEBSITE_NAME} />
    <meta property="og:type" content={ogType} />
    <meta property="og:title" content={title && title.length > 0 ? title : DEFAULT_SEO.title} />
    <meta
      property="og:description"
      content={description && description.length > 0 ? description : DEFAULT_SEO.description}
    />
    <meta property="og:image" content={ogImageUrl && ogImageUrl.length > 0 ? ogImageUrl : DEFAULT_SEO.ogImageUrl} />
    <meta property="og:url" content={canonicalUrl} />
    {children}
  </Head>
);

export default HeadSeo;
