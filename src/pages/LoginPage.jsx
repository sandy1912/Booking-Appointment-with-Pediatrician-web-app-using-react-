









// import React, { useState, useRef, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios'; 
// import backgroundImage from '../assets/ped7.jpg'; 

// function LoginPage() {
//   const navigate = useNavigate();
//   const cardRef = useRef(null);
//   const [formData, setFormData] = useState({
//     email: '',
//     password: ''
//   });
//   const [errors, setErrors] = useState({});
//   const [userType, setUserType] = useState(''); 
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   // Use environment variable or fallback
//   const API_BASE_URL = import.meta.env.VITE_APP_API_URL || 'http://localhost:5000/api';

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
    
//     if (errors[name]) {
//       setErrors(prev => ({
//         ...prev,
//         [name]: ''
//       }));
//     }
//   };

//   const validateForm = () => {
//     const newErrors = {};

//     if (!userType) {
//       newErrors.userType = 'Please select user type';
//     }

//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!formData.email) {
//       newErrors.email = 'Email is required';
//     } else if (!emailRegex.test(formData.email)) {
//       newErrors.email = 'Please enter a valid email address';
//     }

//     if (!formData.password) {
//       newErrors.password = 'Password is required';
//     } else if (formData.password.length < 6) {
//       newErrors.password = 'Password must be at least 6 characters';
//     }

//     return newErrors;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);
//     setErrors({});

//     const validationErrors = validateForm();
    
//     if (Object.keys(validationErrors).length > 0) {
//       setErrors(validationErrors);
//       setIsSubmitting(false);
//       return;
//     }

//     try {
//       // IMPORTANT: Log exactly what we're sending
//       console.log('🔍 Sending login request with data:', {
//         email: formData.email,
//         password: formData.password,
//         userType: userType
//       });

//       // FIXED: Include ALL required fields from LoginDto
//       let loginPayload = {
//         email: formData.email,
//         password: formData.password,
//         userType: userType  // MUST include this - it's [Required] in LoginDto
//       };

//       console.log('📤 Payload being sent:', loginPayload);

//       const response = await axios.post(`${API_BASE_URL}/auth/login`, loginPayload, {
//         headers: {
//           'Content-Type': 'application/json'
//         }
//       });

//       console.log('✅ Login response:', response.data);

//       if (response.data.success) {
//         const { token, Client } = response.data.data;
        
//         localStorage.setItem('token', token);
//         localStorage.setItem('user', JSON.stringify(Client));
        
//         console.log('Login successful:', Client);
//         console.log('User Type received:', Client.userType);
        
//         if (Client.userType === 'Admin' || Client.userType === 'admin') {
//           navigate('/admin-dashboard');
//         } else {
//           navigate('/pediatrician');
//         }
//       } else {
//         setErrors({ submit: response.data.message || 'Login failed' });
//       }

//     } catch (err) {
//       console.error('Login API error:', err);
      
//       if (err.response) {
//         if (err.response.status === 401) {
//           setErrors({ submit: 'Invalid email or password' });
//         } else if (err.response.status === 400) {
//           // Show specific validation errors from backend
//           if (err.response.data.errors) {
//             const errorMessages = Object.values(err.response.data.errors).flat().join(', ');
//             setErrors({ submit: errorMessages });
//           } else if (err.response.data.message) {
//             setErrors({ submit: err.response.data.message });
//           } else {
//             setErrors({ submit: 'Invalid request format' });
//           }
//         } else if (err.response.status === 404) {
//           setErrors({ submit: 'API endpoint not found. Please check backend is running.' });
//         } else {
//           setErrors({ submit: `Server error: ${err.response.status}` });
//         }
//       } else if (err.request) {
//         setErrors({ submit: 'Cannot connect to server. Make sure backend is running.' });
//       } else {
//         setErrors({ submit: err.message || 'Login failed. Please try again.' });
//       }
      
//       console.log('Error details:', {
//         message: err.message,
//         response: err.response?.data,
//         status: err.response?.status
//       });
      
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   // Fixed: Use import.meta.env for Vite or process.env properly
//   useEffect(() => {
//     const testBackendConnection = async () => {
//       try {
//         const response = await axios.get(`${API_BASE_URL}/health`, {
//           timeout: 3000
//         });
//         console.log('Backend connection test:', response.data);
//       } catch (err) {
//         console.warn('Backend connection test failed:', err.message);
//       }
//     };
    
//     // Test in development mode - fixed check
//     if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
//       testBackendConnection();
//     }
//   }, [API_BASE_URL]);

//   // Scroll functions
//   const scrollUp = () => {
//     if (cardRef.current) {
//       cardRef.current.scrollBy({ top: -300, behavior: 'smooth' });
//     }
//   };

//   const scrollDown = () => {
//     if (cardRef.current) {
//       cardRef.current.scrollBy({ top: 300, behavior: 'smooth' });
//     }
//   };

//   // Rest of the UI code remains the same...
//   return (
//     <div style={{
//       minHeight: '100vh',
//       width: '100vw',
//       display: 'flex',
//       alignItems: 'flex-start',
//       justifyContent: 'center',
//       backgroundImage: `url(${backgroundImage})`,
//       backgroundSize: 'cover',
//       backgroundPosition: 'center',
//       backgroundRepeat: 'no-repeat',
//       padding: '20px',
//       position: 'relative',
//       overflow: 'auto',
//     }}>
//       {/* Animated Background Elements */}
//       <div style={{
//         position: 'fixed',
//         top: '-100px',
//         right: '-100px',
//         width: '400px',
//         height: '400px',
//         borderRadius: '50%',
//         background: 'radial-gradient(circle, rgba(62, 144, 231, 0.15) 0%, transparent 70%)',
//         animation: 'float 6s ease-in-out infinite',
//         zIndex: 1
//       }} />
      
//       <div style={{
//         position: 'fixed',
//         bottom: '-150px',
//         left: '-150px',
//         width: '500px',
//         height: '500px',
//         borderRadius: '50%',
//         background: 'radial-gradient(circle, rgba(62, 144, 231, 0.1) 0%, transparent 70%)',
//         animation: 'floatReverse 8s ease-in-out infinite',
//         zIndex: 1
//       }} />
     
//       {/* Back Button */}
//       <button
//         onClick={() => navigate('/')}
//         style={{
//           position: 'fixed',
//           top: '30px',
//           left: '30px',
//           background: 'rgba(255, 255, 255, 0.9)',
//           border: '2px solid #3e90e7',
//           color: '#3e90e7',
//           fontSize: '16px',
//           cursor: 'pointer',
//           padding: '12px 28px',
//           fontWeight: '600',
//           zIndex: 3,
//           borderRadius: '30px',
//           transition: 'all 0.3s',
//           backdropFilter: 'blur(10px)',
//           boxShadow: '0 8px 20px rgba(62, 144, 231, 0.3)',
//           animation: 'fadeIn 0.8s ease-out',
//           display: 'flex',
//           alignItems: 'center',
//           gap: '8px'
//         }}
//         onMouseEnter={(e) => {
//           e.currentTarget.style.background = '#3e90e7';
//           e.currentTarget.style.borderColor = '#3e90e7';
//           e.currentTarget.style.color = 'white';
//           e.currentTarget.style.transform = 'translateY(-2px)';
//           e.currentTarget.style.boxShadow = '0 12px 25px rgba(62, 144, 231, 0.5)';
//         }}
//         onMouseLeave={(e) => {
//           e.currentTarget.style.background = 'rgba(255, 255, 255, 0.9)';
//           e.currentTarget.style.borderColor = '#3e90e7';
//           e.currentTarget.style.color = '#3e90e7';
//           e.currentTarget.style.transform = 'translateY(0)';
//           e.currentTarget.style.boxShadow = '0 8px 20px rgba(62, 144, 231, 0.3)';
//         }}
//       >
//         ← Back to Home
//       </button>
      
//       {/* Logo/Brand */}
//       <div style={{
//         position: 'fixed',
//         top: '30px',
//         right: '30px',
//         zIndex: 3,
//         animation: 'fadeIn 0.8s ease-out'
//       }}>
//         <div style={{
//           display: 'flex',
//           alignItems: 'center',
//           gap: '10px'
//         }}>
//           <div style={{
//             width: '40px',
//             height: '40px',
//             borderRadius: '12px',
//             background: '#3e90e7',
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//             color: 'white',
//             fontSize: '24px',
//             fontWeight: 'bold',
//             boxShadow: '0 6px 15px rgba(62, 144, 231, 0.4)'
//           }}>
//             👶
//           </div>
//           <span style={{
//             color: 'white',
//             fontSize: '20px',
//             fontWeight: '700',
//             textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
//           }}>
//             ChildCare
//           </span>
//         </div>
//       </div>
      
//       {/* Scroll Up Button */}
//       <button
//         onClick={scrollUp}
//         style={{
//           position: 'fixed',
//           bottom: '150px',
//           right: '30px',
//           background: '#3e90e7',
//           border: '3px solid white',
//           color: 'white',
//           fontSize: '28px',
//           cursor: 'pointer',
//           padding: '15px',
//           fontWeight: 'bold',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           zIndex: 1000,
//           borderRadius: '50%',
//           transition: 'all 0.3s',
//           width: '60px',
//           height: '60px',
//           boxShadow: '0 6px 25px rgba(62, 144, 231, 0.7)'
//         }}
//         onMouseEnter={(e) => {
//           e.currentTarget.style.background = '#2d7bd6';
//           e.currentTarget.style.transform = 'scale(1.2)';
//           e.currentTarget.style.boxShadow = '0 10px 35px rgba(62, 144, 231, 0.9)';
//         }}
//         onMouseLeave={(e) => {
//           e.currentTarget.style.background = '#3e90e7';
//           e.currentTarget.style.transform = 'scale(1)';
//           e.currentTarget.style.boxShadow = '0 6px 25px rgba(62, 144, 231, 0.7)';
//         }}
//       >
//         ↑
//       </button>

//       {/* Scroll Down Button */}
//       <button
//         onClick={scrollDown}
//         style={{
//           position: 'fixed',
//           bottom: '70px',
//           right: '30px',
//           background: '#3e90e7',
//           border: '3px solid white',
//           color: 'white',
//           fontSize: '28px',
//           cursor: 'pointer',
//           padding: '15px',
//           fontWeight: 'bold',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           zIndex: 1000,
//           borderRadius: '50%',
//           transition: 'all 0.3s',
//           width: '60px',
//           height: '60px',
//           boxShadow: '0 6px 25px rgba(62, 144, 231, 0.7)'
//         }}
//         onMouseEnter={(e) => {
//           e.currentTarget.style.background = '#2d7bd6';
//           e.currentTarget.style.transform = 'scale(1.2)';
//           e.currentTarget.style.boxShadow = '0 10px 35px rgba(62, 144, 231, 0.9)';
//         }}
//         onMouseLeave={(e) => {
//           e.currentTarget.style.background = '#3e90e7';
//           e.currentTarget.style.transform = 'scale(1)';
//           e.currentTarget.style.boxShadow = '0 6px 25px rgba(62, 144, 231, 0.7)';
//         }}
//       >
//         ↓
//       </button>
      
//       {/* Main Card */}
//       <div 
//         ref={cardRef}
//         style={{
//           width: '100%',
//           maxWidth: '550px',
//           background: '#3e90e7',
//           borderRadius: '25px',
//           boxShadow: '0 25px 70px rgba(62, 144, 231, 0.4)',
//           padding: '40px',
//           textAlign: 'center',
//           zIndex: 2,
//           position: 'relative',
//           animation: 'slideUp 0.8s ease-out',
//           border: '3px solid rgba(255, 255, 255, 0.3)',
//           marginTop: '70px',
//           marginBottom: '40px',
//           maxHeight: '80vh',
//           overflowY: 'auto'
//         }}
//       >
        
       
//         <div style={{ 
//           marginBottom: '30px',
//           position: 'relative'
//         }}>
//           <div style={{
//             width: '80px',
//             height: '80px',
//             borderRadius: '50%',
//             background: 'rgba(255, 255, 255, 0.9)',
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//             margin: '0 auto 25px',
//             color: '#3e90e7',
//             fontSize: '36px',
//             boxShadow: '0 10px 25px rgba(255, 255, 255, 0.3)',
//             animation: 'float 3s ease-in-out infinite'
//           }}>
//             !!
//           </div>
          
//           <h1 style={{
//             color: 'white',
//             fontSize: '32px',
//             fontWeight: '800',
//             marginBottom: '12px',
//             textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
//           }}>
//             Child Care Pediatric Clinic
//           </h1>
//           <p style={{
//             color: 'white',
//             fontSize: '18px',
//             fontWeight: '600',
//             marginBottom: '8px'
//           }}>
//             Welcome Back
//           </p>
//           <p style={{
//             color: 'rgba(255, 255, 255, 0.9)',
//             fontSize: '15px',
//             lineHeight: '1.5',
//             marginBottom: '10px'
//           }}>
//             Sign in to access your account
//           </p>
//         </div>

//         {/* Error Message */}
//         {errors.submit && (
//           <div style={{
//             background: 'rgba(255, 255, 255, 0.95)',
//             color: '#721c24',
//             padding: '16px 20px',
//             borderRadius: '12px',
//             marginBottom: '25px',
//             textAlign: 'center',
//             border: '2px solid rgba(220, 53, 69, 0.3)',
//             fontSize: '14px',
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//             gap: '12px',
//             animation: 'fadeIn 0.5s ease-out',
//             boxShadow: '0 8px 20px rgba(255, 255, 255, 0.2)'
//           }}>
//             <span style={{ fontSize: '20px', color: '#f56565' }}>❌</span>
//             <span>{errors.submit}</span>
//           </div>
//         )}

//         {/* User Type Selection */}
//         <div style={{ marginBottom: '30px' }}>
//           <p style={{
//             color: 'white',
//             fontWeight: '600',
//             fontSize: '15px',
//             marginBottom: '15px',
//             textAlign: 'left',
//             display: 'flex',
//             alignItems: 'center',
//             gap: '8px'
//           }}>
//             <span style={{ 
//               background: 'rgba(255, 255, 255, 0.2)',
//               width: '28px',
//               height: '28px',
//               borderRadius: '50%',
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               fontSize: '14px'
//             }}>
//               1
//             </span>
//             Select User Type *
//           </p>
          
//           <div style={{
//             display: 'grid',
//             gridTemplateColumns: '1fr 1fr',
//             gap: '15px',
//             marginBottom: '15px'
//           }}>
//             {/* Admin Button */}
//             <button
//               type="button"
//               onClick={() => setUserType('admin')}
//               style={{
//                 padding: '18px 15px',
//                 borderRadius: '12px',
//                 border: `2px solid ${userType === 'admin' ? 'white' : 'rgba(255, 255, 255, 0.3)'}`,
//                 background: userType === 'admin' 
//                   ? 'rgba(255, 255, 255, 0.95)' 
//                   : 'rgba(255, 255, 255, 0.1)',
//                 color: userType === 'admin' ? '#3e90e7' : 'white',
//                 fontSize: '16px',
//                 fontWeight: 'bold',
//                 cursor: 'pointer',
//                 transition: 'all 0.3s',
//                 display: 'flex',
//                 flexDirection: 'column',
//                 alignItems: 'center',
//                 gap: '10px',
//                 boxShadow: userType === 'admin' 
//                   ? '0 8px 20px rgba(255, 255, 255, 0.3)' 
//                   : 'none'
//               }}
//               onMouseEnter={(e) => {
//                 if (userType !== 'admin') {
//                   e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
//                   e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.5)';
//                   e.currentTarget.style.transform = 'translateY(-2px)';
//                 }
//               }}
//               onMouseLeave={(e) => {
//                 if (userType !== 'admin') {
//                   e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
//                   e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
//                   e.currentTarget.style.transform = 'translateY(0)';
//                 }
//               }}
//             >
//               <span style={{ fontSize: '28px' }}>👨‍⚕️</span>
//               <span>Admin</span>
//               <span style={{
//                 fontSize: '12px',
//                 fontWeight: 'normal',
//                 opacity: userType === 'admin' ? 0.8 : 0.7
//               }}>
//                 Clinic Management
//               </span>
//             </button>

//             {/* Client Button */}
//             <button
//               type="button"
//               onClick={() => setUserType('Client')}
//               style={{
//                 padding: '18px 15px',
//                 borderRadius: '12px',
//                 border: `2px solid ${userType === 'Client' ? 'white' : 'rgba(255, 255, 255, 0.3)'}`,
//                 background: userType === 'Client' 
//                   ? 'rgba(255, 255, 255, 0.95)' 
//                   : 'rgba(255, 255, 255, 0.1)',
//                 color: userType === 'Client' ? '#3e90e7' : 'white',
//                 fontSize: '16px',
//                 fontWeight: 'bold',
//                 cursor: 'pointer',
//                 transition: 'all 0.3s',
//                 display: 'flex',
//                 flexDirection: 'column',
//                 alignItems: 'center',
//                 gap: '10px',
//                 boxShadow: userType === 'Client' 
//                   ? '0 8px 20px rgba(255, 255, 255, 0.3)' 
//                   : 'none'
//               }}
//               onMouseEnter={(e) => {
//                 if (userType !== 'Client') {
//                   e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
//                   e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.5)';
//                   e.currentTarget.style.transform = 'translateY(-2px)';
//                 }
//               }}
//               onMouseLeave={(e) => {
//                 if (userType !== 'Client') {
//                   e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
//                   e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
//                   e.currentTarget.style.transform = 'translateY(0)';
//                 }
//               }}
//             >
//               <span style={{ fontSize: '28px' }}>👪</span>
//               <span>Client</span>
//               <span style={{
//                 fontSize: '12px',
//                 fontWeight: 'normal',
//                 opacity: userType === 'Client' ? 0.8 : 0.7
//               }}>
//                 Patient/Parent
//               </span>
//             </button>
//           </div>
          
//           {errors.userType && (
//             <div style={{
//               color: '#ffebee',
//               fontSize: '13px',
//               marginTop: '8px',
//               display: 'flex',
//               alignItems: 'center',
//               gap: '8px',
//               textAlign: 'left',
//               paddingLeft: '5px'
//             }}>
//               <span>⚠️</span> {errors.userType}
//             </div>
//           )}
//         </div>

//         <form onSubmit={handleSubmit} noValidate>
//           {/* Email Field */}
//           <div style={{ marginBottom: '25px', textAlign: 'left' }}>
//             <label style={{
//               display: 'block',
//               marginBottom: '10px',
//               color: 'white',
//               fontWeight: '600',
//               fontSize: '15px',
//               alignItems: 'center',
//               gap: '8px'
//             }}>
//               <span style={{ 
//                 background: 'rgba(255, 255, 255, 0.2)',
//                 width: '28px',
//                 height: '28px',
//                 borderRadius: '50%',
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 fontSize: '14px'
//               }}>
//                 2
//               </span>
//               Email Address *
//             </label>
//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               placeholder="Enter your email"
//               style={{
//                 width: '100%',
//                 padding: '16px 20px',
//                 borderRadius: '12px',
//                 border: `2px solid ${errors.email ? '#f56565' : 'rgba(255, 255, 255, 0.3)'}`,
//                 fontSize: '15px',
//                 outline: 'none',
//                 background: 'rgba(255, 255, 255, 0.95)',
//                 transition: 'all 0.3s',
//                 boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.05)'
//               }}
//               onFocus={(e) => {
//                 e.currentTarget.style.borderColor = 'white';
//                 e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255, 255, 255, 0.2)';
//               }}
//               onBlur={(e) => {
//                 e.currentTarget.style.borderColor = errors.email ? '#f56565' : 'rgba(255, 255, 255, 0.3)';
//                 e.currentTarget.style.boxShadow = 'inset 0 2px 4px rgba(0, 0, 0, 0.05)';
//               }}
//             />
//             {errors.email && (
//               <div style={{
//                 color: '#ffebee',
//                 fontSize: '13px',
//                 marginTop: '8px',
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '8px',
//                 paddingLeft: '5px'
//               }}>
//                 <span>⚠️</span> {errors.email}
//               </div>
//             )}
//           </div>

//           {/* Password Field */}
//           <div style={{ marginBottom: '35px', textAlign: 'left' }}>
//             <label style={{
//               display: 'block',
//               marginBottom: '10px',
//               color: 'white',
//               fontWeight: '600',
//               fontSize: '15px',
//               alignItems: 'center',
//               gap: '8px'
//             }}>
//               <span style={{ 
//                 background: 'rgba(255, 255, 255, 0.2)',
//                 width: '28px',
//                 height: '28px',
//                 borderRadius: '50%',
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 fontSize: '14px'
//               }}>
//                 3
//               </span>
//               Password *
//             </label>
//             <input
//               type="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               placeholder="Enter your password"
//               style={{
//                 width: '100%',
//                 padding: '16px 20px',
//                 borderRadius: '12px',
//                 border: `2px solid ${errors.password ? '#f56565' : 'rgba(255, 255, 255, 0.3)'}`,
//                 fontSize: '15px',
//                 outline: 'none',
//                 background: 'rgba(255, 255, 255, 0.95)',
//                 transition: 'all 0.3s',
//                 boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.05)'
//               }}
//               onFocus={(e) => {
//                 e.currentTarget.style.borderColor = 'white';
//                 e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255, 255, 255, 0.2)';
//               }}
//               onBlur={(e) => {
//                 e.currentTarget.style.borderColor = errors.password ? '#f56565' : 'rgba(255, 255, 255, 0.3)';
//                 e.currentTarget.style.boxShadow = 'inset 0 2px 4px rgba(0, 0, 0, 0.05)';
//               }}
//             />
//             {errors.password && (
//               <div style={{
//                 color: '#ffebee',
//                 fontSize: '13px',
//                 marginTop: '8px',
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '8px',
//                 paddingLeft: '5px'
//               }}>
//                 <span>⚠️</span> {errors.password}
//               </div>
//             )}
//           </div>

//           {/* Submit Button */}
//           <button
//             type="submit"
//             disabled={isSubmitting}
//             style={{
//               width: '100%',
//               background: 'rgba(255, 255, 255, 0.95)',
//               color: '#3e90e7',
//               border: 'none',
//               borderRadius: '14px',
//               padding: '18px',
//               fontSize: '16px',
//               fontWeight: 'bold',
//               cursor: isSubmitting ? 'not-allowed' : 'pointer',
//               opacity: isSubmitting ? 0.8 : 1,
//               transition: 'all 0.3s',
//               marginBottom: '20px',
//               boxShadow: '0 10px 25px rgba(255, 255, 255, 0.3)',
//               position: 'relative',
//               overflow: 'hidden'
//             }}
//             onMouseEnter={(e) => {
//               if (!isSubmitting) {
//                 e.currentTarget.style.transform = 'translateY(-3px)';
//                 e.currentTarget.style.boxShadow = '0 15px 35px rgba(255, 255, 255, 0.4)';
//                 e.currentTarget.style.background = 'white';
//               }
//             }}
//             onMouseLeave={(e) => {
//               if (!isSubmitting) {
//                 e.currentTarget.style.transform = 'translateY(0)';
//                 e.currentTarget.style.boxShadow = '0 10px 25px rgba(255, 255, 255, 0.3)';
//                 e.currentTarget.style.background = 'rgba(255, 255, 255, 0.95)';
//               }
//             }}
//           >
//             {isSubmitting ? (
//               <>
//                 <span className="spinner" style={{ 
//                   marginRight: '10px',
//                   border: '3px solid rgba(62, 144, 231, 0.3)',
//                   borderTopColor: '#3e90e7'
//                 }}></span>
//                 Logging in...
//               </>
//             ) : (
//               <>
//                 Login
//                 <span style={{ marginLeft: '10px', fontSize: '18px', transition: 'transform 0.3s ease' }}>
//                   →
//                 </span>
//               </>
//             )}
//           </button>

//           {/* Signup Link */}
//           <div style={{
//             color: 'rgba(255, 255, 255, 0.9)',
//             fontSize: '15px',
//             textAlign: 'center',
//             marginTop: '25px',
//             paddingTop: '25px',
//             borderTop: '1px solid rgba(255, 255, 255, 0.2)'
//           }}>
//             Don't have an account?{' '}
//             <button
//               type="button"
//               onClick={() => navigate('/signup')}
//               style={{
//                 background: 'none',
//                 border: 'none',
//                 color: 'white',
//                 cursor: 'pointer',
//                 fontWeight: '600',
//                 padding: '4px 8px',
//                 fontSize: '15px',
//                 textDecoration: 'none',
//                 transition: 'all 0.3s',
//                 borderRadius: '6px'
//               }}
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
//                 e.currentTarget.style.transform = 'translateY(-1px)';
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.background = 'none';
//                 e.currentTarget.style.transform = 'translateY(0)';
//               }}
//             >
//               Sign up here
//             </button>
//           </div>
//         </form>
//       </div>

//       <style>
//         {`
//           @keyframes fadeIn {
//             from {
//               opacity: 0;
//               transform: translateY(20px);
//             }
//             to {
//               opacity: 1;
//               transform: translateY(0);
//             }
//           }
          
//           @keyframes slideUp {
//             from {
//               opacity: 0;
//               transform: translateY(50px);
//             }
//             to {
//               opacity: 1;
//               transform: translateY(0);
//             }
//           }
          
//           @keyframes float {
//             0%, 100% {
//               transform: translateY(0px);
//             }
//             50% {
//               transform: translateY(-10px);
//             }
//           }
          
//           @keyframes floatReverse {
//             0%, 100% {
//               transform: translateY(0px);
//             }
//             50% {
//               transform: translateY(10px);
//             }
//           }
          
//           .spinner {
//             display: inline-block;
//             width: 20px;
//             height: 20px;
//             border-radius: 50%;
//             animation: spin 1s ease-in-out infinite;
//           }
          
//           @keyframes spin {
//             to { transform: rotate(360deg); }
//           }

//           /* Custom scrollbar */
//           ::-webkit-scrollbar {
//             width: 8px;
//           }
          
//           ::-webkit-scrollbar-track {
//             background: rgba(255, 255, 255, 0.1);
//             border-radius: 10px;
//           }
          
//           ::-webkit-scrollbar-thumb {
//             background: rgba(255, 255, 255, 0.3);
//             border-radius: 10px;
//           }
          
//           ::-webkit-scrollbar-thumb:hover {
//             background: rgba(255, 255, 255, 0.5);
//           }

//           /* Responsive adjustments */
//           @media (max-width: 768px) {
//             .login-card {
//               max-width: 95% !important;
//               padding: 30px 20px !important;
//               margin-top: 60px !important;
//             }
            
//             h1 {
//               font-size: 26px !important;
//             }
            
//             .header-icon {
//               width: 70px !important;
//               height: 70px !important;
//               font-size: 32px !important;
//             }
            
//             .user-type-buttons {
//               grid-template-columns: 1fr !important;
//             }
//           }
//         `}
//       </style>
//     </div>
//   );
// }

// export default LoginPage; 






import React, { useState, useRef,  } from 'react';
import { useNavigate } from 'react-router-dom';
import backgroundImage from '../assets/ped7.jpg'; 

function LoginPage() {
  const navigate = useNavigate();
  const cardRef = useRef(null);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [userType, setUserType] = useState(''); 
  const [isSubmitting, setIsSubmitting] = useState(false);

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

    if (!userType) {
      newErrors.userType = 'Please select user type';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsSubmitting(false);
      return;
    }

    try {
    
          await new Promise(resolve => setTimeout(resolve, 1000));

      
                const mockUser = {
        id: Date.now(),
            email: formData.email,
             name: userType === 'admin' ? 'Admin User' : 'Client User',
        userType: userType,
        token: 'mock-jwt-token-' + Date.now()
      };

     
                localStorage.setItem('token', mockUser.token);
              localStorage.setItem('user', JSON.stringify(mockUser));
      
                    console.log(' Simulated login successful:', mockUser);
      
      
                  if (userType === 'admin' || userType === 'Admin') {
                      navigate('/admin-dashboard');
                      } else if (userType === 'Client' || userType === 'client') {
                    navigate('/pediatrician');
                        } else {
        
                      navigate('/dashboard');
                         }

    } catch (err) {
      console.error('Login error:', err);
      setErrors({ submit: 'Login failed. Please try again.' });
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
                 maxHeight: '80vh',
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
            !!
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
            Welcome Back
          </p>
          <p style={{
                     color: 'rgba(255, 255, 255, 0.9)',
            fontSize: '15px',
                       lineHeight: '1.5',
            marginBottom: '10px'
          }}>
            Sign in to access your account
          </p>
          <p style={{
                  color: 'rgba(255, 255, 255, 0.7)',
            fontSize: '14px',
            fontStyle: 'italic',
                     marginTop: '5px'
          }}>
            Demo Mode: Any valid email and password works
          </p>
        </div>

        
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
            <span style={{ fontSize: '20px', color: '#f56565' }}>Error</span>
            <span>{errors.submit}</span>
          </div>
        )}

      
                    <div style={{ marginBottom: '30px' }}>
                             <p style={{
                         color: 'white',
            fontWeight: '600',
                    fontSize: '15px',
            marginBottom: '15px',
            textAlign: 'left',
                       display: 'flex',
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
            Select User Type *
          </p>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '15px',
            marginBottom: '15px'
          }}>
          
            <button
       type="button"
       onClick={() => setUserType('admin')}
       style={{
                padding: '18px 15px',
         borderRadius: '12px',
       border: `2px solid ${userType === 'admin' ? 'white' : 'rgba(255, 255, 255, 0.3)'}`,
       background: userType === 'admin' 
                  ? 'rgba(255, 255, 255, 0.95)' 
                  : 'rgba(255, 255, 255, 0.1)',
                color: userType === 'admin' ? '#3e90e7' : 'white',
         fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
           transition: 'all 0.3s',
                display: 'flex',
             flexDirection: 'column',
            alignItems: 'center',
                gap: '10px',
                boxShadow: userType === 'admin' 
                  ? '0 8px 20px rgba(255, 255, 255, 0.3)' 
                  : 'none'
              }}
                              onMouseEnter={(e) => {
                                   if (userType !== 'admin') {
                                 e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.5)';
                                               e.currentTarget.style.transform = 'translateY(-2px)';
                }
              }}
                               onMouseLeave={(e) => {
                if (userType !== 'admin') {
                                       e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                               e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }
              }}
            >
              <span style={{ fontSize: '28px' }}>👨‍⚕️</span>
                            <span>Admin</span>
                <span style={{
                     fontSize: '12px',
                fontWeight: 'normal',
                opacity: userType === 'admin' ? 0.8 : 0.7
              }}>
                Clinic Management
              </span>
            </button>

            
      <button
     type="button"
         onClick={() => setUserType('Client')}
              style={{
           padding: '18px 15px',
                borderRadius: '12px',
                border: `2px solid ${userType === 'Client' ? 'white' : 'rgba(255, 255, 255, 0.3)'}`,
                background: userType === 'Client' 
                  ? 'rgba(255, 255, 255, 0.95)' 
              : 'rgba(255, 255, 255, 0.1)',
                color: userType === 'Client' ? '#3e90e7' : 'white',
           fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
            transition: 'all 0.3s',
          display: 'flex',
                flexDirection: 'column',
     alignItems: 'center',
                gap: '10px',
          boxShadow: userType === 'Client' 
                  ? '0 8px 20px rgba(255, 255, 255, 0.3)' 
                  : 'none'
              }}
                            onMouseEnter={(e) => {
                                if (userType !== 'Client') {
                                       e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                                         e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.5)';
                           e.currentTarget.style.transform = 'translateY(-2px)';
                }
              }}
                           onMouseLeave={(e) => {
                            if (userType !== 'Client') {
                                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                                       e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                                             e.currentTarget.style.transform = 'translateY(0)';
                }
              }}
            >
              <span style={{ fontSize: '28px' }}>👪</span>
                 <span>Client</span>
                    <span style={{
                fontSize: '12px',
                fontWeight: 'normal',
                opacity: userType === 'Client' ? 0.8 : 0.7
              }}>
                Patient/Parent
              </span>
            </button>
          </div>
          
      {errors.userType && (
       <div style={{
              color: '#ffebee',
         fontSize: '13px',
              marginTop: '8px',
           display: 'flex',
              alignItems: 'center',
           gap: '8px',
         textAlign: 'left',
              paddingLeft: '5px'
            }}>
              <span>!</span> {errors.userType}
            </div>
          )}
        </div>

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
                2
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
                <span>!!</span> {errors.email}
              </div>
            )}
          </div>

         
                      <div style={{ marginBottom: '35px', textAlign: 'left' }}>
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
                <span>!!</span> {errors.password}
              </div>
            )}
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
                Logging in...
              </>
            ) : (
              <>
                Login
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
                     Don't have an account?{' '}
                     <button
              type="button"
                       onClick={() => navigate('/signup')}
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
              Sign up here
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
                             .login-card {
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
            
            .user-type-buttons {
              grid-template-columns: 1fr !important;
            }
          }
        `}
      </style>
    </div>
  );
}

export default LoginPage;