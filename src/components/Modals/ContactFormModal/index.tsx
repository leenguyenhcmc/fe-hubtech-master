import { Button, Form } from 'antd';
import axios from 'axios';
import { CaretDownOutlined, Input, Select, Space, Text, SelectOption, TextArea } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { formData, menu } from '@src/data';

import { CForm, CModal } from './styles';

type ContactFormModalProps = {
  visible: boolean;
  onCancel: () => void;
};

const ContactFormModal = ({ visible, onCancel }: ContactFormModalProps) => {
  const router = useRouter();
  const { locale = 'vi' } = router;
  const [isLoading, setIsLoading] = React.useState(false);
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    const d = new Date();

    setIsLoading(true);

    axios
      .post('https://sheet.best/api/sheets/16e04ad6-d461-47d3-9a5b-232e95377ce0', {
        'Họ và tên': values?.fullName,
        'Đối tượng': values?.object,
        'Số điện thoại': values?.phoneNumber,
        Email: values?.email,
        'Thời gian': d.toDateString(),
        'Mô tả': values?.description,
      })
      .then((response: any) => {
        form.resetFields();
      })
      .finally(() => {
        setIsLoading(false);
      });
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
      <CForm layout="vertical" form={form} onFinish={onFinish}>
        <Text size="lg" color="primary" weight="extraBold" styles={{ display: 'block', textAlign: 'center' }}>
          {formData[locale]?.title}
        </Text>
        {/* <Space height={6} />
        <Text size="xxs" styles={{ display: 'block', textAlign: 'center', color: '#8C8C8C' }}>
          Thông tin của quý khách sẽ được HUB Technology tiếp nhận, xử lý và bảo mật. Chúng tôi sẽ liên lạc thời gian
          sớm nhất
        </Text> */}

        <Space height={12} />
        <Form.Item
          label={<Text weight="bold">{formData[locale]?.name?.label}</Text>}
          name="fullName"
          required={false}
          rules={[
            {
              required: true,
              message: 'Họ tên không được trống',
            },
          ]}
        >
          <Input placeholder={formData[locale]?.name?.placeholder} />
        </Form.Item>
        <Form.Item
          label={<Text weight="bold">{formData[locale]?.organization?.label}</Text>}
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
            placeholder={formData[locale]?.organization?.placeholder}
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
        <Form.Item
          label={<Text weight="bold">{formData[locale]?.email?.label}</Text>}
          name="email"
          required={false}
          rules={[
            {
              required: true,
              message: 'Email không được trống',
            },
            {
              required: true,
              type: 'email',
              message: 'Không đúng định dạng Email',
            },
          ]}
        >
          <Input placeholder={formData[locale]?.email?.placeholder} />
        </Form.Item>
        <Form.Item
          label={<Text weight="bold">{formData[locale]?.phone?.label}</Text>}
          name="phoneNumber"
          required={false}
          rules={[
            {
              required: true,
              message: 'Số điện thoại không được để trống',
            },
          ]}
        >
          <Input placeholder={formData[locale]?.phone?.placeholder} />
        </Form.Item>

        <Form.Item
          label={<Text weight="bold">{formData[locale]?.description?.label}</Text>}
          name="description"
          required={false}
          rules={[
            {
              required: true,
              message: 'Nội dung không được trống',
            },
          ]}
        >
          <TextArea placeholder={formData[locale]?.description?.placeholder} rows={3} />
        </Form.Item>

        <div className="actions">
          <Button loading={isLoading} type="primary" htmlType="submit" style={{ width: '100%', height: 50 }}>
            {formData[locale]?.submit?.label}
          </Button>
        </div>
      </CForm>
    </CModal>
  );
};

export default ContactFormModal;
