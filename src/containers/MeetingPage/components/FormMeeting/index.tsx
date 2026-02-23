import { Form } from 'antd';
import React from 'react';

import { CCalendar, FormWrapper } from './styles';

const FormMeeting = () => {
  const [form] = Form.useForm();

  return (
    <FormWrapper>
      <CCalendar />
    </FormWrapper>
  );
};

export default FormMeeting;
