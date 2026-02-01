import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import backgroundImage from '../assets/ped7.jpg'; 

function SignupPage() {
  const navigate = useNavigate();
  const cardRef = useRef(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    userType: 'Client' 
  });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

 
  const API_BASE_URL = import.meta.env.VITE_APP_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    console.log('Form Data:', formData);
    console.log('Errors:', errors);
  }, [formData, errors]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

   
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    } else if (formData.firstName.length < 2) {
      newErrors.firstName = 'First name must be at least 2 characters';
    }

    
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    } else if (formData.lastName.length < 2) {
      newErrors.lastName = 'Last name must be at least 2 characters';
    }

   
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    
    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      newErrors.phone = 'Phone number should be 10-15 digits';
    }

   
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    } else if (!/(?=.*[A-Z])/.test(formData.password)) {
      newErrors.password = 'Password must contain at least one uppercase letter';
    } else if (!/(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain at least one number';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSuccessMessage('');
    setErrors({});
    
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsSubmitting(false);
      return;
    }

    try {
      console.log(' Submitting registration form:', {
        email: formData.email,
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phoneNumber,
        userType: formData.userType,
        hasPassword: !!formData.password
      });

     
      const registrationPayload = {
        email: formData.email,
        password: formData.password,
        firstName: formData.firstName,
        lastName: formData.lastName,
        phoneNumber: formData.phone,
        userType: formData.userType 
      };

      console.log(' Registration payload:', registrationPayload);

      const response = await axios.post(`${API_BASE_URL}/auth/register`, registrationPayload, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      console.log(' Registration response:', response.data);

      if (response.data.success) {
        setSuccessMessage('Registration successful! Redirecting to login...');
        
      
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          password: '',
          confirmPassword: '',
          userType: 'Client'
        });

       
        setTimeout(() => {
          navigate('/login');
        }, 2000);

      } else {
        setErrors({ submit: response.data.message || 'Registration failed' });
      }

    } catch (err) {
      console.error(' Registration API error:', err);
      
      if (err.response) {
        if (err.response.status === 400) {
         
          if (err.response.data.errors) {
            const errorMessages = Object.values(err.response.data.errors).flat().join(', ');
            setErrors({ submit: errorMessages });
          } else if (err.response.data.message) {
            setErrors({ submit: err.response.data.message });
          } else {
            setErrors({ submit: 'Invalid registration data' });
          }
        } else if (err.response.status === 409) {
          setErrors({ submit: 'Email already exists. Please use a different email or login.' });
        } else {
          setErrors({ submit: `Server error: ${err.response.status}` });
        }
      } else if (err.request) {
        setErrors({ submit: 'Cannot connect to server. Make sure backend is running.' });
      } else {
        setErrors({ submit: err.message || 'Registration failed. Please try again.' });
      }
      
    } finally {
      setIsSubmitting(false);
    }
  };

 
  const scrollUp = () => {
    if (cardRef.current) {
      cardRef.current.scrollBy({ top: -300, behavior: 'smooth' });
    }
  };

  const scrollDown = () => {
    if (cardRef.current) {
      cardRef.current.scrollBy({ top: 300, behavior: 'smooth' });
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      width: '100vw',
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'center',
      backgroundImage: `url(${backgroundImage})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      padding: '20px',
      position: 'relative',
      overflow: 'auto',
    }}>
     
      <div style={{
        position: 'fixed',
        top: '-100px',
        right: '-100px',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(62, 144, 231, 0.15) 0%, transparent 70%)',
        animation: 'float 6s ease-in-out infinite',
        zIndex: 1
      }} />
      
      <div style={{
        position: 'fixed',
        bottom: '-150px',
        left: '-150px',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(62, 144, 231, 0.1) 0%, transparent 70%)',
        animation: 'floatReverse 8s ease-in-out infinite',
        zIndex: 1
      }} />
     
      
      <button
        onClick={() => navigate('/')}
        style={{
          position: 'fixed',
          top: '30px',
          left: '30px',
          background: 'rgba(255, 255, 255, 0.9)',
          border: '2px solid #3e90e7',
          color: '#3e90e7',
          fontSize: '16px',
          cursor: 'pointer',
          padding: '12px 28px',
          fontWeight: '600',
          zIndex: 3,
          borderRadius: '30px',
          transition: 'all 0.3s',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 8px 20px rgba(62, 144, 231, 0.3)',
          animation: 'fadeIn 0.8s ease-out',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = '#3e90e7';
          e.currentTarget.style.borderColor = '#3e90e7';
          e.currentTarget.style.color = 'white';
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 12px 25px rgba(62, 144, 231, 0.5)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.9)';
          e.currentTarget.style.borderColor = '#3e90e7';
          e.currentTarget.style.color = '#3e90e7';
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 8px 20px rgba(62, 144, 231, 0.3)';
        }}
      >
        ← Back to Home
      </button>
      
     
      <div style={{
        position: 'fixed',
        top: '30px',
        right: '30px',
        zIndex: 3,
        animation: 'fadeIn 0.8s ease-out'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            background: '#3e90e7',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '24px',
            fontWeight: 'bold',
            boxShadow: '0 6px 15px rgba(62, 144, 231, 0.4)'
          }}>
            👶
          </div>
          <span style={{
            color: 'white',
            fontSize: '20px',
            fontWeight: '700',
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
          }}>
            ChildCare
          </span>
        </div>
      </div>
      
     
      <button
        onClick={scrollUp}
        style={{
          position: 'fixed',
          bottom: '150px',
          right: '30px',
          background: '#3e90e7',
          border: '3px solid white',
          color: 'white',
          fontSize: '28px',
          cursor: 'pointer',
          padding: '15px',
          fontWeight: 'bold',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          borderRadius: '50%',
          transition: 'all 0.3s',
          width: '60px',
          height: '60px',
          boxShadow: '0 6px 25px rgba(62, 144, 231, 0.7)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = '#2d7bd6';
          e.currentTarget.style.transform = 'scale(1.2)';
          e.currentTarget.style.boxShadow = '0 10px 35px rgba(62, 144, 231, 0.9)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = '#3e90e7';
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 6px 25px rgba(62, 144, 231, 0.7)';
        }}
      >
        ↑
      </button>

      
      <button
        onClick={scrollDown}
        style={{
          position: 'fixed',
          bottom: '70px',
          right: '30px',
          background: '#3e90e7',
          border: '3px solid white',
          color: 'white',
          fontSize: '28px',
          cursor: 'pointer',
          padding: '15px',
          fontWeight: 'bold',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          borderRadius: '50%',
          transition: 'all 0.3s',
          width: '60px',
          height: '60px',
          boxShadow: '0 6px 25px rgba(62, 144, 231, 0.7)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = '#2d7bd6';
          e.currentTarget.style.transform = 'scale(1.2)';
          e.currentTarget.style.boxShadow = '0 10px 35px rgba(62, 144, 231, 0.9)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = '#3e90e7';
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 6px 25px rgba(62, 144, 231, 0.7)';
        }}
      >
        ↓
      </button>
      
      
      <div 
        ref={cardRef}
        style={{
          width: '100%',
          maxWidth: '550px',
          background: '#3e90e7',
          borderRadius: '25px',
          boxShadow: '0 25px 70px rgba(62, 144, 231, 0.4)',
          padding: '40px',
          textAlign: 'center',
          zIndex: 2,
          position: 'relative',
          animation: 'slideUp 0.8s ease-out',
          border: '3px solid rgba(255, 255, 255, 0.3)',
          marginTop: '70px',
          marginBottom: '40px',
          maxHeight: '85vh',
          overflowY: 'auto'
        }}
      >
        <div style={{ 
          marginBottom: '30px',
          position: 'relative'
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 25px',
            color: '#3e90e7',
            fontSize: '36px',
            boxShadow: '0 10px 25px rgba(255, 255, 255, 0.3)',
            animation: 'float 3s ease-in-out infinite'
          }}>
            ✍️
          </div>
          
          <h1 style={{
            color: 'white',
            fontSize: '32px',
            fontWeight: '800',
            marginBottom: '12px',
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
          }}>
            Child Care Pediatric Clinic
          </h1>
          <p style={{
            color: 'white',
            fontSize: '18px',
            fontWeight: '600',
            marginBottom: '8px'
          }}>
            Create Your Account
          </p>
          <p style={{
            color: 'rgba(255, 255, 255, 0.9)',
            fontSize: '15px',
            lineHeight: '1.5',
            marginBottom: '10px'
          }}>
            Register to book appointments and manage your child's health
          </p>
        </div>

        
        {successMessage && (
          <div style={{
            background: 'rgba(255, 255, 255, 0.95)',
            color: '#155724',
            padding: '16px 20px',
            borderRadius: '12px',
            marginBottom: '25px',
            textAlign: 'center',
            border: '2px solid rgba(76, 175, 80, 0.3)',
            fontSize: '14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            animation: 'fadeIn 0.5s ease-out',
            boxShadow: '0 8px 20px rgba(255, 255, 255, 0.2)'
          }}>
            <span style={{ fontSize: '20px', color: '#48bb78' }}>Done</span>
            <span>{successMessage}</span>
          </div>
        )}

       
        {errors.submit && (
          <div style={{
            background: 'rgba(255, 255, 255, 0.95)',
            color: '#721c24',
            padding: '16px 20px',
            borderRadius: '12px',
            marginBottom: '25px',
            textAlign: 'center',
            border: '2px solid rgba(220, 53, 69, 0.3)',
            fontSize: '14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            animation: 'fadeIn 0.5s ease-out',
            boxShadow: '0 8px 20px rgba(255, 255, 255, 0.2)'
          }}>
            <span style={{ fontSize: '20px', color: '#f56565' }}>!</span>
            <span>{errors.submit}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
         
          <div style={{ marginBottom: '25px', textAlign: 'left' }}>
            <label style={{
              display: 'block',
              marginBottom: '10px',
              color: 'white',
              fontWeight: '600',
              fontSize: '15px',
              alignItems: 'center',
              gap: '8px'
            }}>
              <span style={{ 
                background: 'rgba(255, 255, 255, 0.2)',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px'
              }}>
                1
              </span>
              First Name *
            </label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="Enter your first name"
              style={{
                width: '100%',
                padding: '16px 20px',
                borderRadius: '12px',
                border: `2px solid ${errors.firstName ? '#f56565' : 'rgba(255, 255, 255, 0.3)'}`,
                fontSize: '15px',
                transition: 'all 0.3s',
                outline: 'none',
                background: 'rgba(255, 255, 255, 0.95)',
                boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.05)'
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = 'white';
                e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255, 255, 255, 0.2)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = errors.firstName ? '#f56565' : 'rgba(255, 255, 255, 0.3)';
                e.currentTarget.style.boxShadow = 'inset 0 2px 4px rgba(0, 0, 0, 0.05)';
              }}
            />
            {errors.firstName && (
              <div style={{
                color: '#ffebee',
                fontSize: '13px',
                marginTop: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                paddingLeft: '5px'
              }}>
                <span>!</span> {errors.firstName}
              </div>
            )}
          </div>

       
          <div style={{ marginBottom: '25px', textAlign: 'left' }}>
            <label style={{
              display: 'block',
              marginBottom: '10px',
              color: 'white',
              fontWeight: '600',
              fontSize: '15px',
              alignItems: 'center',
              gap: '8px'
            }}>
              <span style={{ 
                background: 'rgba(255, 255, 255, 0.2)',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px'
              }}>
                2
              </span>
              Last Name *
            </label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Enter your last name"
              style={{
                width: '100%',
                padding: '16px 20px',
                borderRadius: '12px',
                border: `2px solid ${errors.lastName ? '#f56565' : 'rgba(255, 255, 255, 0.3)'}`,
                fontSize: '15px',
                transition: 'all 0.3s',
                outline: 'none',
                background: 'rgba(255, 255, 255, 0.95)',
                boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.05)'
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = 'white';
                e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255, 255, 255, 0.2)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = errors.lastName ? '#f56565' : 'rgba(255, 255, 255, 0.3)';
                e.currentTarget.style.boxShadow = 'inset 0 2px 4px rgba(0, 0, 0, 0.05)';
              }}
            />
            {errors.lastName && (
              <div style={{
                color: '#ffebee',
                fontSize: '13px',
                marginTop: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                paddingLeft: '5px'
              }}>
                <span>!</span> {errors.lastName}
              </div>
            )}
          </div>

         
          <div style={{ marginBottom: '25px', textAlign: 'left' }}>
            <label style={{
              display: 'block',
              marginBottom: '10px',
              color: 'white',
              fontWeight: '600',
              fontSize: '15px',
              alignItems: 'center',
              gap: '8px'
            }}>
              <span style={{ 
                background: 'rgba(255, 255, 255, 0.2)',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px'
              }}>
                3
              </span>
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              style={{
                width: '100%',
                padding: '16px 20px',
                borderRadius: '12px',
                border: `2px solid ${errors.email ? '#f56565' : 'rgba(255, 255, 255, 0.3)'}`,
                fontSize: '15px',
                outline: 'none',
                background: 'rgba(255, 255, 255, 0.95)',
                transition: 'all 0.3s',
                boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.05)'
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = 'white';
                e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255, 255, 255, 0.2)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = errors.email ? '#f56565' : 'rgba(255, 255, 255, 0.3)';
                e.currentTarget.style.boxShadow = 'inset 0 2px 4px rgba(0, 0, 0, 0.05)';
              }}
            />
            {errors.email && (
              <div style={{
                color: '#ffebee',
                fontSize: '13px',
                marginTop: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                paddingLeft: '5px'
              }}>
                <span>!</span> {errors.email}
              </div>
            )}
          </div>

          
          <div style={{ marginBottom: '25px', textAlign: 'left' }}>
            <label style={{
              display: 'block',
              marginBottom: '10px',
              color: 'white',
              fontWeight: '600',
              fontSize: '15px',
              alignItems: 'center',
              gap: '8px'
            }}>
              <span style={{ 
                background: 'rgba(255, 255, 255, 0.2)',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px'
              }}>
                4
              </span>
              Phone Number *
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              style={{
                width: '100%',
                padding: '16px 20px',
                borderRadius: '12px',
                border: `2px solid ${errors.phone ? '#f56565' : 'rgba(255, 255, 255, 0.3)'}`,
                fontSize: '15px',
                outline: 'none',
                background: 'rgba(255, 255, 255, 0.95)',
                transition: 'all 0.3s',
                boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.05)'
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = 'white';
                e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255, 255, 255, 0.2)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = errors.phone ? '#f56565' : 'rgba(255, 255, 255, 0.3)';
                e.currentTarget.style.boxShadow = 'inset 0 2px 4px rgba(0, 0, 0, 0.05)';
              }}
            />
            {errors.phone && (
              <div style={{
                color: '#ffebee',
                fontSize: '13px',
                marginTop: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                paddingLeft: '5px'
              }}>
                <span>!</span> {errors.phone}
              </div>
            )}
          </div>

         
          <div style={{ marginBottom: '25px', textAlign: 'left' }}>
            <label style={{
              display: 'block',
              marginBottom: '10px',
              color: 'white',
              fontWeight: '600',
              fontSize: '15px',
              alignItems: 'center',
              gap: '8px'
            }}>
              <span style={{ 
                background: 'rgba(255, 255, 255, 0.2)',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px'
              }}>
                5
              </span>
              Password *
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              style={{
                width: '100%',
                padding: '16px 20px',
                borderRadius: '12px',
                border: `2px solid ${errors.password ? '#f56565' : 'rgba(255, 255, 255, 0.3)'}`,
                fontSize: '15px',
                outline: 'none',
                background: 'rgba(255, 255, 255, 0.95)',
                transition: 'all 0.3s',
                boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.05)'
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = 'white';
                e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255, 255, 255, 0.2)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = errors.password ? '#f56565' : 'rgba(255, 255, 255, 0.3)';
                e.currentTarget.style.boxShadow = 'inset 0 2px 4px rgba(0, 0, 0, 0.05)';
              }}
            />
            {errors.password && (
              <div style={{
                color: '#ffebee',
                fontSize: '13px',
                marginTop: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                paddingLeft: '5px'
              }}>
                <span>!</span> {errors.password}
              </div>
            )}
          </div>

          
         
          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            padding: '15px',
            borderRadius: '10px',
            marginBottom: '25px',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            <p style={{
              color: 'rgba(255, 255, 255, 0.9)',
              fontSize: '13px',
              marginBottom: '8px',
              fontWeight: '600'
            }}>
              Password Requirements:
            </p>
            <ul style={{
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '12px',
              paddingLeft: '20px',
              margin: 0,
              listStyleType: 'none'
            }}>
              <li style={{ marginBottom: '4px' }}>• At least 6 characters</li>
              <li style={{ marginBottom: '4px' }}>• At least one uppercase letter</li>
              <li>• At least one number</li>
            </ul>
          </div>

          
          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              width: '100%',
              background: 'rgba(255, 255, 255, 0.95)',
              color: '#3e90e7',
              border: 'none',
              borderRadius: '14px',
              padding: '18px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              opacity: isSubmitting ? 0.8 : 1,
              transition: 'all 0.3s',
              marginBottom: '20px',
              boxShadow: '0 10px 25px rgba(255, 255, 255, 0.3)',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              if (!isSubmitting) {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 15px 35px rgba(255, 255, 255, 0.4)';
                e.currentTarget.style.background = 'white';
              }
            }}
            onMouseLeave={(e) => {
              if (!isSubmitting) {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 25px rgba(255, 255, 255, 0.3)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.95)';
              }
            }}
          >
            {isSubmitting ? (
              <>
                <span className="spinner" style={{ 
                  marginRight: '10px',
                  border: '3px solid rgba(62, 144, 231, 0.3)',
                  borderTopColor: '#3e90e7'
                }}></span>
                Registering...
              </>
            ) : (
              <>
                Sign Up
                <span style={{ marginLeft: '10px', fontSize: '18px', transition: 'transform 0.3s ease' }}>
                  →
                </span>
              </>
            )}
          </button>

          
          <div style={{
            color: 'rgba(255, 255, 255, 0.9)',
            fontSize: '15px',
            textAlign: 'center',
            marginTop: '25px',
            paddingTop: '25px',
            borderTop: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => navigate('/login')}
              style={{
                background: 'none',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                fontWeight: '600',
                padding: '4px 8px',
                fontSize: '15px',
                textDecoration: 'none',
                transition: 'all 0.3s',
                borderRadius: '6px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'none';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Login here
            </button>
          </div>
        </form>
      </div>

      <style>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(50px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes float {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-10px);
            }
          }
          
          @keyframes floatReverse {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(10px);
            }
          }
          
          .spinner {
            display: inline-block;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            animation: spin 1s ease-in-out infinite;
          }
          
          @keyframes spin {
            to { transform: rotate(360deg); }
          }

          
          ::-webkit-scrollbar {
            width: 8px;
          }
          
          ::-webkit-scrollbar-track {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 10px;
          }
          
          ::-webkit-scrollbar-thumb {
            background: rgba(255, 255, 255, 0.3);
            border-radius: 10px;
          }
          
          ::-webkit-scrollbar-thumb:hover {
            background: rgba(255, 255, 255, 0.5);
          }

         
          @media (max-width: 768px) {
            .signup-card {
              max-width: 95% !important;
              padding: 30px 20px !important;
              margin-top: 60px !important;
            }
            
            h1 {
              font-size: 26px !important;
            }
            
            .header-icon {
              width: 70px !important;
              height: 70px !important;
              font-size: 32px !important;
            }
          }
        `}
      </style>
    </div>
  );
}

export default SignupPage;