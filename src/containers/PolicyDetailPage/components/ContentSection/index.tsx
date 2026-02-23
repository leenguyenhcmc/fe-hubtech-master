import { Anchor, Col, Row } from 'antd';
import classNames from 'classnames';
import { Column, Space, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import * as React from 'react';

import { DownloadIcon } from '@src/components/Icons';
import { theme } from '@src/styled';

import PolicyModal from '../Download';
import { AnchorStyle, CAnchor, CCol, DownloadBorder, FileDownload, IconDownload, TextPDF, Wrapper } from './styles';

interface Props {
  policy: any;
}

const ContentSection = ({ policy }: Props): JSX.Element => {
  const { Link } = Anchor;
  const router = useRouter();
  const [isModalVisible, setIsModalVisible] = React.useState(false);

  const [screen, setScreen] = React.useState<string>('100%');
  const [space, setSpace] = React.useState(false);

  const handleDownload = (link: string) => {
    router.push(link);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  React.useEffect(() => {
    if (window.innerWidth < 1024) {
      setScreen('');
      setSpace(true);
    } else {
      setScreen('638px');
      setSpace(false);
    }
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setScreen('');
        setSpace(true);
      } else {
        setScreen('638px');
        setSpace(false);
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [screen, space]);

  const renderMenuPolicy: any = (itemPolicy: any) => (
    <>
      {itemPolicy?.subTableOfContent &&
        itemPolicy?.subTableOfContent?.length > 0 &&
        itemPolicy?.subTableOfContent?.map((item: any) => (
          <>
            {item.title && <Link key={item.id} href={item.id} title={item.title} className="anchor-sub" />}
            {item?.subTableOfContent && item?.subTableOfContent?.length > 0 && renderMenuPolicy(item)}
          </>
        ))}
    </>
  );

  return (
    <Wrapper className="u-content">
      <Column>
        <Row gutter={[24, 24]} style={{ width: '100%', margin: 0 }}>
          <div
            id="container"
            className={classNames('u-padding-horizontal', 'u-content')}
            style={{ width: '100%', padding: '0 ' }}
          >
            {/* <Row> */}
            <CCol xs={24} sm={24} lg={8}>
              <CAnchor
                // onClick={handleClick}
                affix={false}
                showInkInFixed
                offsetTop={95}
                style={{ position: 'sticky', top: '100px', textAlign: 'justify' }}
              >
                <AnchorStyle>
                  {policy?.tableOfContent?.map((items: any) => (
                    <Link href={items.id} title={items.title} key={items.id}>
                      <Text>{renderMenuPolicy(items)}</Text>
                    </Link>
                  ))}
                </AnchorStyle>
              </CAnchor>
            </CCol>
            <Space height={36} />
            <Col xs={24} sm={24} lg={16} className="main-content-policy">
              <Space height={12} />
              <div
                style={{ color: theme.colors.text.primary, lineHeight: '26px' }}
                dangerouslySetInnerHTML={{ __html: policy.content }}
              />
              <Space height={12} />
              {policy?.listFile && policy?.listFile?.length > 0 && (
                <div style={{ paddingLeft: `${space ? '0' : '32px'}`, maxWidth: `${screen}` }}>
                  <Text
                    lineHeight="18px"
                    weight="bold"
                    size="xs"
                    styles={{ display: 'block', fontStyle: 'italic', color: '#595959' }}
                  >
                    Tập tin được đính kèm. Bạn có thể tải tại đây !
                  </Text>
                  <Space height={24} />
                  <Row gutter={[12, 12]}>
                    {policy?.listFile?.map((item: any) => (
                      <Col xs={24} sm={24} md={24} lg={12}>
                        <FileDownload onClick={() => handleDownload(item.link)}>
                          <TextPDF>
                            <IconDownload>{item.logo}</IconDownload>
                            <div style={{ paddingLeft: '12px' }}>{item.title}</div>
                          </TextPDF>
                          <DownloadBorder>
                            <IconDownload>
                              <DownloadIcon width="18px" />
                            </IconDownload>
                          </DownloadBorder>
                        </FileDownload>
                        <PolicyModal
                          path={item.link}
                          isModalVisible={isModalVisible}
                          handleOk={handleCancel}
                          handleCancel={handleCancel}
                          type={item.type}
                        />
                      </Col>
                    ))}
                  </Row>
                </div>
              )}
            </Col>
            {/* </Row> */}
          </div>
        </Row>
      </Column>
    </Wrapper>
  );
};

export default ContentSection;
