import { Button, Form, Row, Col, Input } from 'antd';
import { CaretDownOutlined, Select, Space, Text, SelectOption, Row as CRow, Column } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { useAppSelector } from '@src/app';
import { CheckFilledIcon } from '@src/components/Icons';
import { menu } from '@src/data';
import { selectAuth } from '@src/slice';
import { theme } from '@src/styled';

import { CForm, CModal, FormWrapper, Image } from './styles';

const imgTrial = require('@src/assets/images/app/img_trial.png');

type TrialFormModalProps = {
  visible: boolean;
  onCancel: () => void;
};

const TrialFormModal = ({ visible, onCancel }: TrialFormModalProps) => {
  const router = useRouter();
  const { locale = 'vi' } = router;
  const [isLoading, setIsLoading] = React.useState(false);
  const [form] = Form.useForm();
  const auth = useAppSelector(selectAuth);

  const onFinish = (values: any) => {
    const d = new Date();
  };

  return (
    <CModal
      visible={visible}
      centered
      onCancel={() => {
        onCancel();
      }}
      destroyOnClose
    >
      <Column width="100%" alignItems="center">
        <Text size="lg" color="primary" weight="extraBold" styles={{ display: 'block', textAlign: 'center' }}>
          Dùng thử 30 ngày
        </Text>
        <Space height={6} />
        <Text size="xxs" styles={{ width: '520px', display: 'block', textAlign: 'center', color: '#8C8C8C' }}>
          Thông tin của quý khách sẽ được HUB Technology tiếp nhận, xử lý và bảo mật. Chúng tôi sẽ liên lạc thời gian
          sớm nhất
        </Text>
        <Space height={24} />
        <Row style={{ width: '100%' }}>
          <Col span={12}>
            <Column styles={{ paddingRight: '36px' }}>
              <Image src={imgTrial} alt="abc" />
              <Space height={18} />

              <Column styles={{ gap: 12 }}>
                {[
                  '100 MB lưu trữ',
                  'Truy suất nguồn gốc miễn phí',
                  'Tự động nhận dự báo',
                  'Báo hàng cho nhà cung cấp',
                ].map((item: string) => (
                  <CRow styles={{ gap: 10 }}>
                    <CheckFilledIcon width="20px" height="20px" color={theme.colors.success} />
                    <Text color="secondary">{item}</Text>
                  </CRow>
                ))}
              </Column>

              <Space height={12} />
            </Column>
          </Col>
          <Col span={12}>
            <FormWrapper>
              <CForm layout="vertical" form={form} onFinish={onFinish}>
                <Form.Item
                  label={<Text weight="bold">Thông tin của bạn:</Text>}
                  name="fullName"
                  required={false}
                  rules={[
                    {
                      required: true,
                      message: 'Họ tên không được trống',
                    },
                  ]}
                >
                  <Input disabled placeholder="Họ và tên" defaultValue={auth?.item?.displayName ?? ''} />
                </Form.Item>
                <Form.Item
                  label={<Text weight="bold">Tên miền của bạn:</Text>}
                  name="domain"
                  required={false}
                  rules={[
                    {
                      required: true,
                      message: 'Tên miền không được trống',
                    },
                  ]}
                >
                  <Input placeholder="Tên miền" addonAfter=".hubtech.asia" />
                </Form.Item>
                <Form.Item
                  label={<Text weight="bold">Bạn thuộc đơn vị:</Text>}
                  name="object"
                  required={false}
                  rules={[
                    {
                      required: true,
                      message: 'Họ tên không được trống',
                    },
                  ]}
                >
                  <Select
                    placeholder="Vui lòng lựa chọn "
                    icon={{
                      children: <CaretDownOutlined />,
                    }}
                    width="100%"
                    height="50px"
                  >
                    {(menu[locale] ?? [])
                      .find((item: any) => item.route == '/solutions')
                      ?.subMenu.map((solution: any) => (
                        <SelectOption value={solution.label}>
                          <Text styles={{ display: 'block', lineHeight: '36px' }}>{solution.label}</Text>
                        </SelectOption>
                      ))}
                  </Select>
                </Form.Item>

                <Text size="xxs" styles={{ color: '#8c8c8c' }}>
                  Bằng cách nhấp vào bên dưới, bạn đồng ý với Điều khoản dịch vụ và{' '}
                  <Text onClick={() => router.push('/chinh-sach')}>Chính sách quyền riêng tư của HUBTECH.</Text>
                </Text>

                <Space height={18} />

                <div className="actions">
                  <Button loading={isLoading} type="primary" htmlType="submit" style={{ width: '100%', height: 50 }}>
                    Tạo ngay
                  </Button>
                </div>
              </CForm>
            </FormWrapper>
          </Col>
        </Row>
      </Column>
    </CModal>
  );
};

export default TrialFormModal;
