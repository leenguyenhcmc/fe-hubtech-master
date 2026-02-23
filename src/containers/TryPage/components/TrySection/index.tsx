import { unwrapResult } from '@reduxjs/toolkit';
import { Button, Form, Row, Col, Input } from 'antd';
import classNames from 'classnames';
import { Space, Text, Row as CRow, Column, Notification } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { updateCurrentEntity } from '@src/api';
import { useAppDispatch, useAppSelector } from '@src/app';
import { BeeFilledIcon, CheckFilledIcon } from '@src/components/Icons';
import { env } from '@src/env';
import { createCustomDomain, findAccount, selectAccount, selectAppDevice, selectAuth } from '@src/slice';
import { theme } from '@src/styled';
import { validateURL } from '@src/utils';

import ObjectSelect from '../ObjectSelect';
import ProductSelected from '../ProductSelected';
import { CForm, FormWrapper, Wrapper } from './styles';

const TrySection = () => {
  const appDevice = useAppSelector(selectAppDevice);
  const [objectType, setObjectType] = React.useState('/solutions/supplier');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState(false);
  const [form] = Form.useForm();
  const auth = useAppSelector(selectAuth);
  const account = useAppSelector(selectAccount);
  const [domain, setDomain] = React.useState('');
  const [isValidDomain, setIsValidDomain] = React.useState(true);
  const [isExistDomain, setIsExistDomain] = React.useState(false);

  const handleVerifyURL = (e: any) => {
    setIsValidDomain(validateURL(`https://${e.target.value}.${env.hubtech.hubtechWebApp?.substring(8)}`));
    setDomain(e.target.value);
  };

  const onFinish = async (values: any) => {
    if (!isValidDomain || isExistDomain) {
      return;
    }
    setIsLoading(true);
    try {
      updateCurrentEntity(account?.user?.id, account?.user?.type);
      const result: any = await dispatch(
        createCustomDomain({
          domain: `https://${values?.domain}.${env.hubtech.hubtechWebApp?.substring(8)}`,
          needSupport: false,
          domainStatus: 0,
        })
      ).unwrap();

      setDomain('');
      setIsValidDomain(true);
      setIsExistDomain(false);

      window.open(`${result?.domain}/admin`);
    } catch (error) {
      Notification('error', 'Đăng ký dùng thử thất bại', '', appDevice.device);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectObjectType = (val: string) => {
    if (!account?.user?.domain) {
      setObjectType(val);
    }
  };

  React.useEffect(() => {
    const handleValidDomain = async (domainValue: string) => {
      try {
        const result: any = await dispatch(
          findAccount({
            select: ['id'],
            where: {
              domain: `https://${domain}.${env.hubtech.hubtechWebApp?.substring(8)}`,
            },
          })
        );
        const { data } = unwrapResult(result);
        if (data.length > 0) {
          setIsExistDomain(true);
        } else {
          setIsExistDomain(false);
        }
      } catch (error: any) {
        console.log('An error occurred while finding entities');
      }
    };

    const delayTime = setTimeout(() => {
      if (domain !== '') {
        handleValidDomain(domain);
      }
    }, 200);

    return () => clearTimeout(delayTime);
  }, [dispatch, domain]);

  React.useEffect(() => {
    if (account?.user?.domain) {
      form.setFieldsValue({ domain: account?.user?.domain.split(`${env.hubtech.hubtechWebApp?.substring(8)}`)[0] });
    }
  }, [account?.user?.domain]);

  return (
    <Wrapper className={classNames('u-content')}>
      <Column width="100%" alignItems="center">
        <Space height={64} />
        <Text
          className="u-heading"
          size="lg"
          weight="extraBold"
          color="primary"
          styles={{ display: 'block', textAlign: 'center' }}
        >
          Dùng thử 3 tháng
        </Text>
        <Space height={6} />
        <Text lineHeight="26px" color="secondary" style={{ display: 'block', textAlign: 'center' }}>
          Thông tin của quý khách sẽ được HUB Technology tiếp nhận, xử lý và bảo mật. Chúng tôi sẽ liên lạc thời gian
          sớm nhất
        </Text>
        <Space height={36} />
        <Row style={{ width: '100%' }}>
          <Col xs={24} md={12}>
            <Column styles={{ paddingRight: '36px', position: 'sticky', top: 124, left: 18 }}>
              <Text size="sm" weight="extraBold" color="primary" styles={{ fontSize: '15px !important' }}>
                Sản phẩm
              </Text>
              <Space height={18} />
              <ProductSelected
                icon={<BeeFilledIcon />}
                title="HUB BEE"
                description="Quản trị dữ liệu - Mua bán - Website"
                color="#5BB449"
                hoverBackground="#EFF7ED"
              />
              <Space height={24} />
              <Text size="sm" weight="extraBold" color="primary" styles={{ fontSize: '15px !important' }}>
                Thông số
              </Text>
              <Space height={18} />
              <Row gutter={[18, 18]}>
                {[
                  '100 MB lưu trữ',
                  'Tạo tối đa 3 thực thể',
                  'Tạo tối đa 5 liên kết',
                  'Tạo tối đa 1 chuỗi cung ứng',
                  'Tạo tối đa 3 tên miền riêng',
                ].map((item: string) => (
                  <Col xs={24} md={12}>
                    <CRow styles={{ gap: 10 }}>
                      <CheckFilledIcon width="20px" height="20px" color={theme.colors.success} />
                      <Text color="secondary">{item}</Text>
                    </CRow>
                  </Col>
                ))}
              </Row>
              <Space height={24} />
              <Text size="sm" weight="extraBold" color="primary" styles={{ fontSize: '15px !important' }}>
                Tính năng
              </Text>
              <Space height={18} />
              <Row gutter={[18, 18]}>
                {[
                  'Truy xuất nguồn gốc',
                  'Dự báo sản lượng',
                  'Menu đặt hàng',
                  'Đồng bộ sản phẩm',
                  'Chính sách giá bán',
                  'Chính sách dự báo',
                ].map((item: string) => (
                  <Col xs={24} md={12}>
                    <CRow styles={{ gap: 10 }}>
                      <CheckFilledIcon width="20px" height="20px" color={theme.colors.success} />
                      <Text color="secondary">{item}</Text>
                    </CRow>
                  </Col>
                ))}
              </Row>

              <Space height={12} />
            </Column>
          </Col>
          <Col xs={24} md={12}>
            <FormWrapper>
              <CForm layout="vertical" form={form} onFinish={onFinish}>
                <Form.Item label={<Text weight="bold">Thông tin của bạn:</Text>} name="fullName" required={false}>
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
                  hasFeedback
                  validateStatus={
                    account?.user?.domain
                      ? 'success'
                      : domain.length > 0
                      ? !isValidDomain || isExistDomain
                        ? 'error'
                        : 'success'
                      : 'error'
                  }
                  help={
                    domain.length > 0 && !account?.user?.domain ? (
                      !isValidDomain ? (
                        'Tên miền không hợp lệ!'
                      ) : isExistDomain ? (
                        'Tên miền đã tồn tại!'
                      ) : (
                        <Text color="main">Có thể sử dụng tên miền này</Text>
                      )
                    ) : null
                  }
                >
                  <Input
                    onChange={handleVerifyURL}
                    disabled={account?.user?.domain != null}
                    placeholder="Tên miền"
                    addonAfter={env.hubtech.hubtechWebApp?.substring(8)}
                  />
                </Form.Item>

                <Form.Item label={<Text weight="bold">Bạn thuộc đơn vị:</Text>} required={false}>
                  <ObjectSelect objectTypeActive={objectType} onSelect={handleSelectObjectType} />
                </Form.Item>

                <Text size="xxs" styles={{ color: '#8c8c8c', display: 'block', textAlign: 'center' }}>
                  Bằng cách nhấp vào bên dưới, bạn đồng ý với Điều khoản dịch vụ và{' '}
                  <Text color="main" size="xxs" onClick={() => router.push('/chinh-sach')}>
                    Chính sách quyền riêng tư của HUBTECH.
                  </Text>
                </Text>

                <Space height={18} />

                <div className="actions">
                  {account?.user?.domain ? (
                    <Button
                      disabled={!account?.user?.id}
                      loading={isLoading}
                      onClick={() => window.open(`${account?.user?.domain}/admin`)}
                      type="primary"
                      style={{ width: '100%', height: 50 }}
                    >
                      Trang quản trị
                    </Button>
                  ) : (
                    <Button
                      disabled={!account?.user?.id}
                      loading={isLoading}
                      type="primary"
                      htmlType="submit"
                      style={{ width: '100%', height: 50 }}
                    >
                      Dùng thử
                    </Button>
                  )}
                </div>
              </CForm>
            </FormWrapper>
          </Col>
        </Row>
        <Space height={36} />
      </Column>
    </Wrapper>
  );
};

export default TrySection;
