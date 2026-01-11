import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import { topUpValidationSchema } from '../utils/validation';
import { topUp, fetchBalance } from '../store/slices/transactionSlice';
import { fetchProfile } from '../store/slices/profileSlice';
import { formatCurrency } from '../utils/formatters';
import Header from '../components/Header';
import ProfileBalance from '../components/ProfileBalance';
import './TopUp.css';

// Import assets
import Logo from '../assets/Website Assets/Logo.png';

const TopUp = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading: transactionLoading } = useSelector((state) => state.transaction);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showFailedModal, setShowFailedModal] = useState(false);
  const [submittedAmount, setSubmittedAmount] = useState(0);

  useEffect(() => {
    dispatch(fetchProfile());
    dispatch(fetchBalance());
  }, [dispatch]);
  const formik = useFormik({
    initialValues: {
      amount: '',
    },
    validationSchema: topUpValidationSchema,
    onSubmit: (values) => {
      setSubmittedAmount(values.amount);
      setShowConfirmModal(true);
    },
  });

  const handleQuickAmount = (amount) => {
    formik.setFieldValue('amount', amount);
  };
  const handleConfirmTopUp = async () => {
    setShowConfirmModal(false);
    
    try {
      await dispatch(topUp(submittedAmount)).unwrap();
      setShowSuccessModal(true);
      formik.resetForm();
      await dispatch(fetchBalance());
    } catch {
      setShowFailedModal(true);
    }
  };

  const handleCloseSuccessModal = () => {
    setShowSuccessModal(false);
    navigate('/');
  };

  const handleCloseFailedModal = () => {
    setShowFailedModal(false);
  };
  const handleCancelConfirm = () => {
    setShowConfirmModal(false);
  };
  return (
    <div className="topup-container">
      <Header />
      <ProfileBalance />

      {/* Top Up Form Section */}
      <section className="topup-form-section">
        <div className="container">
          <div className="topup-form-wrapper">
            <h2 className="topup-title">Silahkan masukan</h2>
            <h3 className="topup-subtitle">Nominal Top Up</h3>

            <form onSubmit={formik.handleSubmit} className="topup-form">
              <div className="form-group">
                <div className="input-wrapper">
                  <span className="input-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="5" width="20" height="14" rx="2" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </span>
                  <input
                    type="number"
                    id="amount"
                    name="amount"
                    placeholder="masukkan nominal Top Up"
                    value={formik.values.amount}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className={formik.touched.amount && formik.errors.amount ? 'input-error' : ''}
                  />
                </div>
                {formik.touched.amount && formik.errors.amount && (
                  <div className="error-message">{formik.errors.amount}</div>
                )}
                <button 
                  type="submit" 
                  className="submit-button"
                  disabled={!formik.values.amount || transactionLoading}
                >
                  Top Up
                </button>
              </div>

              <div className="quick-amounts">
                <button
                  type="button"
                  className="quick-amount-btn"
                  onClick={() => handleQuickAmount(10000)}
                >
                  Rp10.000
                </button>
                <button
                  type="button"
                  className="quick-amount-btn"
                  onClick={() => handleQuickAmount(20000)}
                >
                  Rp20.000
                </button>
                <button
                  type="button"
                  className="quick-amount-btn"
                  onClick={() => handleQuickAmount(50000)}
                >
                  Rp50.000
                </button>
                <button
                  type="button"
                  className="quick-amount-btn"
                  onClick={() => handleQuickAmount(100000)}
                >
                  Rp100.000
                </button>
                <button
                  type="button"
                  className="quick-amount-btn"
                  onClick={() => handleQuickAmount(250000)}
                >
                  Rp250.000
                </button>
                <button
                  type="button"
                  className="quick-amount-btn"
                  onClick={() => handleQuickAmount(500000)}
                >
                  Rp500.000
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-icon-wrapper">
              <img src={Logo} alt="Logo" className="modal-logo" />
            </div>
            <p className="modal-text">
              Anda yakin untuk Top Up sebesar
            </p>
            <h3 className="modal-amount">{formatCurrency(submittedAmount)} ?</h3>
            <div className="modal-actions">
              <button 
                onClick={handleConfirmTopUp} 
                className="modal-button confirm"
                disabled={transactionLoading}
              >
                Ya, lanjutkan Top Up
              </button>
              <button 
                onClick={handleCancelConfirm} 
                className="modal-button cancel"
              >
                Batalkan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-icon-wrapper success">
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                <circle cx="30" cy="30" r="30" fill="#52BD94"/>
                <path d="M20 30L27 37L40 24" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <p className="modal-text">Top Up sebesar</p>
            <h3 className="modal-amount">{formatCurrency(submittedAmount)}</h3>
            <p className="modal-text success-text">berhasil!</p>
            <button 
              onClick={handleCloseSuccessModal} 
              className="modal-button back"
            >
              Kembali ke Beranda
            </button>
          </div>
        </div>
      )}

      {/* Failed Modal */}
      {showFailedModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-icon-wrapper failed">
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                <circle cx="30" cy="30" r="30" fill="#F13B2F"/>
                <path d="M22 22L38 38M38 22L22 38" stroke="white" strokeWidth="4" strokeLinecap="round"/>
              </svg>
            </div>
            <p className="modal-text">Top Up sebesar</p>
            <h3 className="modal-amount">{formatCurrency(submittedAmount)}</h3>
            <p className="modal-text failed-text">gagal</p>
            <button 
              onClick={handleCloseFailedModal} 
              className="modal-button back"
            >
              Kembali ke Beranda
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TopUp;
