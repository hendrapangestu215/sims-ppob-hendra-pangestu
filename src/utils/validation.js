import * as Yup from 'yup';

// Login Validation Schema
export const loginValidationSchema = Yup.object({
  email: Yup.string()
    .email('Format email tidak valid')
    .required('Email harus diisi'),
  password: Yup.string()
    .min(8, 'Password minimal 8 karakter')
    .required('Password harus diisi'),
});

// Registration Validation Schema
export const registrationValidationSchema = Yup.object({
  email: Yup.string()
    .email('Format email tidak valid')
    .required('Email harus diisi'),
  firstName: Yup.string()
    .required('Nama depan harus diisi')
    .min(2, 'Nama depan minimal 2 karakter'),
  lastName: Yup.string()
    .required('Nama belakang harus diisi')
    .min(2, 'Nama belakang minimal 2 karakter'),
  password: Yup.string()
    .min(8, 'Password minimal 8 karakter')
    .required('Password harus diisi'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Password tidak cocok')
    .required('Konfirmasi password harus diisi'),
});

// Profile Update Validation Schema
export const profileUpdateValidationSchema = Yup.object({
  firstName: Yup.string()
    .required('Nama depan harus diisi')
    .min(2, 'Nama depan minimal 2 karakter'),
  lastName: Yup.string()
    .required('Nama belakang harus diisi')
    .min(2, 'Nama belakang minimal 2 karakter'),
});

// Top Up Validation Schema
export const topUpValidationSchema = Yup.object({
  amount: Yup.number()
    .min(10000, 'Nominal top up minimal Rp 10.000')
    .max(1000000, 'Nominal top up maksimal Rp 1.000.000')
    .required('Nominal top up harus diisi')
    .typeError('Nominal harus berupa angka'),
});

// Profile Image Validation
export const validateProfileImage = (file) => {
  const validTypes = ['image/jpeg', 'image/png'];
  const maxSize = 100 * 1024; // 100KB

  if (!file) {
    return { valid: false, message: 'File harus dipilih' };
  }

  if (!validTypes.includes(file.type)) {
    return { valid: false, message: 'Format file harus JPEG atau PNG' };
  }

  if (file.size > maxSize) {
    return { valid: false, message: 'Ukuran file maksimal 100KB' };
  }

  return { valid: true };
};
