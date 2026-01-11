import React, { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import { fetchProfile, updateProfile } from '../store/slices/profileSlice';
import { profileService } from '../services/profileService';
import { logout } from '../store/slices/authSlice';
import Header from '../components/Header';
import './Profile.css';

// Import assets
import ProfilePhoto from '../assets/Website Assets/Profile Photo.png';

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { data: profile } = useSelector((state) => state.profile);
  const [isEditing, setIsEditing] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    dispatch(fetchProfile());
  }, [dispatch]);

  const validationSchema = Yup.object({
    email: Yup.string().email('Email tidak valid').required('Email wajib diisi'),
    first_name: Yup.string().required('Nama depan wajib diisi'),
    last_name: Yup.string().required('Nama belakang wajib diisi'),
  });

  const formik = useFormik({
    initialValues: {
      email: profile?.email || '',
      first_name: profile?.first_name || '',
      last_name: profile?.last_name || '',
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: async (values) => {
      // Only submit if we're in editing mode
      if (!isEditing) return;

      // Check if values actually changed
      if (values.first_name === profile?.first_name && values.last_name === profile?.last_name) {
        setIsEditing(false);
        return;
      }

      try {
        await dispatch(updateProfile({ 
          firstName: values.first_name, 
          lastName: values.last_name 
        })).unwrap();
        toast.success('Profile berhasil diperbarui');
        setIsEditing(false);
        dispatch(fetchProfile());
      } catch {
        toast.error('Gagal memperbarui profile');
      }
    },
  });

  const handleEditClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsEditing(true);
  };

  const handleCancelEdit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsEditing(false);
    formik.resetForm();
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const handleImageClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isEditing) {
      fileInputRef.current?.click();
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file size (max 100kb)
    if (file.size > 100 * 1024) {
      toast.error('Ukuran file maksimal 100kb');
      return;
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('File harus berupa gambar');
      return;
    }

    setUploading(true);
    try {
      await profileService.updateProfileImage(file);
      toast.success('Foto profile berhasil diperbarui');
      dispatch(fetchProfile());
    } catch {
      toast.error('Gagal mengupload foto profile');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="profile-container">
      <Header />

      <section className="profile-section">
        <div className="container">
          <div className="profile-content">
            <div className="profile-avatar-section">
              <div 
                className={`profile-avatar-wrapper ${isEditing ? 'editable' : ''}`}
                onClick={handleImageClick}
              >
                <img 
                  src={profile?.profile_image || ProfilePhoto} 
                  alt="Profile" 
                  className="profile-avatar-large"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = ProfilePhoto;
                  }}
                />
                {isEditing && (
                  <div className="avatar-edit-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                  </div>
                )}
                {uploading && (
                  <div className="avatar-loading">
                    <div className="spinner"></div>
                  </div>
                )}
              </div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              style={{ display: 'none' }}
            />

            <h1 className="profile-name-edit">{profile?.first_name} {profile?.last_name}</h1>

            <form onSubmit={formik.handleSubmit} className="profile-form" onKeyDown={(e) => {
              if (e.key === 'Enter' && !isEditing) {
                e.preventDefault();
              }
            }}>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <div className="input-wrapper">
                  <span className="input-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </span>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formik.values.email}
                    readOnly
                    className="form-input readonly"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="first_name">Nama Depan</label>
                <div className="input-wrapper">
                  <span className="input-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                  </span>
                  <input
                    type="text"
                    id="first_name"
                    name="first_name"
                    value={formik.values.first_name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    readOnly={!isEditing}
                    className={`form-input ${!isEditing ? 'readonly' : ''} ${formik.touched.first_name && formik.errors.first_name ? 'error' : ''}`}
                  />
                </div>
                {formik.touched.first_name && formik.errors.first_name && (
                  <div className="error-message">{formik.errors.first_name}</div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="last_name">Nama Belakang</label>
                <div className="input-wrapper">
                  <span className="input-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                  </span>
                  <input
                    type="text"
                    id="last_name"
                    name="last_name"
                    value={formik.values.last_name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    readOnly={!isEditing}
                    className={`form-input ${!isEditing ? 'readonly' : ''} ${formik.touched.last_name && formik.errors.last_name ? 'error' : ''}`}
                  />
                </div>
                {formik.touched.last_name && formik.errors.last_name && (
                  <div className="error-message">{formik.errors.last_name}</div>
                )}
              </div>

              {isEditing && (
                <button 
                  type="submit" 
                  className="btn-primary"
                  disabled={formik.isSubmitting}
                >
                  Simpan
                </button>
              )}
            </form>

            {!isEditing ? (
              <>
                <button 
                  type="button" 
                  className="btn-primary"
                  onClick={handleEditClick}
                >
                  Edit Profile
                </button>
                <button 
                  type="button" 
                  className="btn-secondary"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            ) : (
              <button 
                type="button" 
                className="btn-secondary"
                onClick={handleCancelEdit}
              >
                Batalkan
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Profile;
