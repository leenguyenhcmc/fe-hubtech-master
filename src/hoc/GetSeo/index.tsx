import * as React from 'react';

import HeadSeo from '@src/components/App/HeadSeo';

type Props = {
  data: any;
  children: React.ReactNode;
};

const GetSeo = ({ data, children }: Props) => (
  <>
    <HeadSeo
      title={`${data?.title}`}
      description={data?.description}
      canonicalUrl={`${data?.canonicalUrl}`}
      ogImageUrl={data?.image}
      ogTwitterImage={data?.image}
      site={data?.site}
      siteName={data?.siteName}
      icon={data?.icon}
      keywords={data?.keywords}
      ogType="article"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: `
          {
            "@context": "http://schema.org",
            "@type": "Organization",
            "@id":"https://hubtech.asia/#organization",
            "name":"Công ty cổ phần công nghệ HUB",
            "alternateName": "HUBTECH.ASIA",
            "legalName": "HUB Technology JSC",
            "url": "https://hubtech.asia/",
            "logo": "https://public-asset-cdn.hubtech.asia/website/hubtech/logo/logo_hub.png",
            "sameAs": [
            "https://www.facebook.com/hubtech.asia",
            "https://www.youtube.com/@hubtechasia"
            ]
          }
          `,
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: `
          {
            "@context": "http://schema.org",
            "@id": "https://hubtech.asia/#website",
            "@type": "WebSite",
            "url": "https://hubtech.asia/",
            "name": "HUBTECH.ASIA"
            }
          `,
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: `
          {
            "@context": "http://schema.org",
            "@type": "LocalBusiness",
            "image":{
            "@type": "ImageObject",
            "@id": "https://hubtech.asia/#logo",
            "url": "https://public-asset-cdn.hubtech.asia/website/hubtech/logo/logo_hub.png",
            "caption": "HUBTECH.ASIA - Nền Tảng Chuyển Đối Số Toàn Diện"
            },
            "priceRange": "$$$",
            "address": {
            "@type": "PostalAddress",
            "streetAddress": "34 Hồng Hà, Phường 2",
            "addressLocality": "Tân Bình, Hồ Chí Minh",
            "addressRegion": "Việt Nam",
            "addressCountry": "Hồ Chí Minh"
            },
            "description": "HUBTECH.ASIA là nền tảng kết nối và quản trị toàn diện cho doanh nghiệp, Hợp Tác Xã. Giúp bạn quy trình hóa và tự động hoá toàn diện doanh nghiệp từ khâu sản xuất đến vận hành và bán hàng. Xây dựng thương hiệu và cá nhân hóa thương hiệu cho từng doanh nghiệp với bản sắc độc bản.",
            "name": "HUBTECH.ASIA"
            }
          `,
        }}
      />
    </HeadSeo>
    {children}
  </>
);

export default GetSeo;
