# SIMS PPOB - Hendra Pangestu

Payment Point Online Bank (PPOB) Application - Front End Assignment

## 📋 Features

1. ✅ **Registrasi** - User registration with validation
2. ✅ **Login** - User authentication
3. ✅ **Lihat Profile** - View user profile
4. ✅ **Update Profile Data** - Edit user information
5. ✅ **Update Profile Picture** - Upload profile image
6. ✅ **Top Up** - Add balance to account
7. ✅ **Pembayaran** - Payment transactions
8. ✅ **Riwayat Transaksi** - Transaction history

## 🚀 Technology Stack

- **React** (Vite)
- **Redux Toolkit** - State Management
- **React Router** - Navigation
- **Axios** - HTTP Client
- **Formik & Yup** - Form Validation
- **React Toastify** - Notifications

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── ProtectedRoute.jsx
│   └── PublicRoute.jsx
├── pages/              # Page components
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Home.jsx
│   ├── Profile.jsx
│   ├── TopUp.jsx
│   ├── Payment.jsx
│   └── TransactionHistory.jsx
├── services/           # API services
│   ├── api.js
│   ├── authService.js
│   ├── profileService.js
│   ├── transactionService.js
│   └── informationService.js
├── store/              # Redux store
│   ├── store.js
│   └── slices/
│       ├── authSlice.js
│       ├── profileSlice.js
│       ├── transactionSlice.js
│       └── informationSlice.js
└── utils/              # Utility functions
    ├── validation.js
    └── formatters.js
```

## 🔧 Installation

```bash
npm install
```

## 🏃 Run Development Server

```bash
npm run dev
```

## 📝 API Documentation

API Base URL: `https://take-home-test-api.nutech-integrasi.com`

Documentation: `https://api-doc-tht.nutech-integrasi.com`
