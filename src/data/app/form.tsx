const viFormData: any = {
  title: 'Biểu mẫu đăng ký',
  name: {
    label: 'Họ và tên',
    placeholder: 'Họ và tên',
  },
  organization: {
    label: 'Bạn thuộc đơn vị',
    placeholder: 'Vui lòng lựa chọn',
  },
  email: {
    label: 'Email',
    placeholder: 'Email',
  },
  phone: {
    label: 'Số điện thoại',
    placeholder: 'Số điện thoại',
  },
  description: {
    label: 'Bạn cần hỗ trợ',
    placeholder: 'Mô tả',
  },
  submit: {
    label: 'Gửi liên hệ',
  },
};

const enFormData: any = {
  title: 'Registration Form',
  name: {
    label: 'Full Name',
    placeholder: 'Full Name',
  },
  organization: {
    label: 'You Belong to the Organization',
    placeholder: 'Please Select',
  },
  email: {
    label: 'Email',
    placeholder: 'Email',
  },
  phone: {
    label: 'Phone Number',
    placeholder: 'Phone Number',
  },
  description: {
    label: 'You Need Support',
    placeholder: 'Description',
  },
  submit: {
    label: 'Submit Contact',
  },
};

export const formData: any = {
  vi: viFormData,
  en: enFormData,
};
