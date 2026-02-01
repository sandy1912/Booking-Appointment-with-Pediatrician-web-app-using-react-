import React, { useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import backgroundImage from '../assets/ped7.jpg';

function BookAppointmentPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { doctor } = location.state || {};
  const scrollRef = useRef(null);

  const [message, setMessage] = useState({ type: '', text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

           const [formData, setFormData] = useState({
    parentName: '',
        parentPhone: '',
    parentEmail: '',
         appointmentDate: '',
    appointmentTime: '',
        appointmentType: 'in-person',
    reason: '',
        children: [
      {
            id: 1,
        name: '',
                age: '',
        gender: 'male',
               weight: '',
        height: '',
          medicalHistory: '',
        currentSymptoms: ''
      }
    ]
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };





                    const handleChildChange = (id, field, value) => {
    const updatedChildren = formData.children.map(child => {
      if (child.id === id) {
        return { ...child, [field]: value };
      }
      return child;
    });
    setFormData({
      ...formData,
      children: updatedChildren
    });
  };

             const addChild = () => {
    const newChild = {
      id: Date.now(),
      name: '',
      age: '',
             gender: 'male',
      weight: '',
                height: '',
      medicalHistory: '',
      currentSymptoms: ''
    };
    setFormData({
      ...formData,
      children: [...formData.children, newChild]
    });
  };

 
 
               const removeChild = (id) => {
    if (formData.children.length > 1) {
      const updatedChildren = formData.children.filter(child => child.id !== id);
      setFormData({
        ...formData,
        children: updatedChildren
      });
    }
  };

                  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => {
      setMessage({ type: '', text: '' });
    }, 5000);
  };

                     const validateForm = () => {
    if (!formData.parentName.trim()) {
      return 'Parent name is required';
    }
    if (!formData.parentPhone.trim()) {
      return 'Phone number is required';
    }
              if (!formData.parentEmail.trim()) {
      return 'Email address is required';
    }
    if (!formData.appointmentDate) {
      return 'Appointment date is required';
    }
                     if (!formData.appointmentTime) {
      return 'Appointment time is required';
    }
    if (!formData.reason.trim()) {
      return 'Reason for visit is required';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(formData.parentEmail)) {
      return 'Please enter a valid email address';
    }

    const phoneRegex = /^[\d\s\-\\+\\(\\)]{10,}$/;
    if (!phoneRegex.test(formData.parentPhone.replace(/\D/g, ''))) {
      return 'Please enter a valid phone number (at least 10 digits)';
    }

    for (let child of formData.children) {
      if (!child.name.trim()) {
        return `Child ${formData.children.indexOf(child) + 1} name is required`;
      }
                  if (!child.age || child.age < 0 || child.age > 18) {
        return `Child ${formData.children.indexOf(child) + 1} age must be between 0-18`;
      }
    }

    return null;
  };

             const handleSubmit = async (e) => {
    e.preventDefault();
    
           const error = validateForm();
    if (error) {
      showMessage('error', error);
      return;
    }

    setIsSubmitting(true);

               try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      const appointmentId = 'APT-' + Date.now().toString().slice(-6);
      
      const appointmentData = {
        id: appointmentId,
        doctor,
        ...formData,
        bookedAt: new Date().toISOString(),
        status: 'confirmed'
      };

                 localStorage.setItem('lastAppointment', JSON.stringify(appointmentData));

      showMessage('success', `Appointment booked successfully! Your appointment ID is ${appointmentId}`);

      setTimeout(() => {
        navigate('/booking-details', { 
          state: { 
            appointmentData 
          } 
        });
      }, 2000);

    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      showMessage('error', 'Failed to book appointment. Please try again.');
    } finally {
        setIsSubmitting(false);
    }
  };

            const scrollUp = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ top: -300, behavior: 'smooth' });
    }
  };

                const scrollDown = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ top: 300, behavior: 'smooth' });
    }
  };

                    const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 9; hour <= 17; hour++) {
      for (let minute of ['00', '30']) {
        const time = `${hour.toString().padStart(2, '0')}:${minute}`;
        slots.push(time);
      }
    }
    return slots;
  };

              if (!doctor) {
    navigate('/pediatrician');
    return null;
  }

  return (
     <div style={{
      minHeight: '100vh',
       width: '100vw',
      display: 'flex',
       flexDirection: 'column',
      alignItems: 'center',
      backgroundImage: `url(${backgroundImage})`,
       backgroundSize: 'cover',
      backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
      padding: '20px',
      position: 'relative',
    }}>
      
      {message.text && (
        <div style={{
          position: 'fixed',
          top: '80px',
             left: '50%',
            transform: 'translateX(-50%)',
          zIndex: 2000,
          padding: '15px 30px',
          borderRadius: '15px',
          backgroundColor: message.type === 'success' 
            ? 'rgba(62, 144, 231, 0.95)' 
            : 'rgba(244, 67, 54, 0.95)',
          color: 'white',
          fontWeight: 'bold',
               boxShadow: '0 8px 30px rgba(0, 0, 0, 0.25)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
              minWidth: '400px',
          textAlign: 'center',
          animation: 'slideDown 0.3s ease-out',
          border: message.type === 'success' 
            ? '2px solid rgba(46, 125, 50, 0.8)' 
            : '2px solid rgba(198, 40, 40, 0.8)',
          backdropFilter: 'blur(10px)'
        }}>
          <span style={{ 
            fontSize: '24px',
            filter: 'drop-shadow(0 2px 2px rgba(0,0,0,0.2))'
          }}>
            {message.type === 'success' ? '✓' : '⚠'}
          </span>
          <span>{message.text}</span>
        </div>
      )}

              <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
            right: 0,
        backgroundColor: 'rgba(62, 144, 231, 0.95)',
        padding: '15px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 1000,
           boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
           backdropFilter: 'blur(10px)',
        borderBottom: '2px solid rgba(255, 255, 255, 0.3)'
      }}>
        <button
          onClick={() => navigate('/pediatrician')}
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
                border: '2px solid rgba(255, 255, 255, 0.3)',
            color: 'white',
               fontSize: '16px',
                  cursor: 'pointer',
            padding: '10px 24px',
            fontWeight: '600',
                display: 'flex',
            alignItems: 'center',
            gap: '8px',
            borderRadius: '12px',
            transition: 'all 0.3s ease',
            backdropFilter: 'blur(5px)'
          }}
              onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.5)';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
                    onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          ← Back
        </button>
        
        <h2 style={{
          color: 'white',
          margin: 0,
          fontSize: '24px',
          fontWeight: '700',
          textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
        }}>
          Book Appointment with {doctor.name}
        </h2>

                     <div style={{ display: 'flex', gap: '15px' }}>
          <button
                      onClick={() => navigate('/parent-profile')}
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              color: 'white',
              fontSize: '16px',
                             cursor: 'pointer',
              padding: '10px 24px',
              fontWeight: '600',
              borderRadius: '12px',
                      transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backdropFilter: 'blur(5px)'
            }}
                                   onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
                        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.5)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
                                onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
             Parent Profile
          </button>
          
          <button
            onClick={() => navigate('/')}
            style={{
                      background: 'rgba(244, 67, 54, 0.2)',
              border: '2px solid rgba(244, 67, 54, 0.4)',
                   color: '#ffcdd2',
              fontSize: '16px',
                       cursor: 'pointer',
              padding: '10px 24px',
              fontWeight: '600',
              borderRadius: '12px',
              transition: 'all 0.3s ease',
              backdropFilter: 'blur(5px)'
            }}
                         onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(244, 67, 54, 0.3)';
              e.currentTarget.style.borderColor = 'rgba(244, 67, 54, 0.6)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
                        onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(244, 67, 54, 0.2)';
              e.currentTarget.style.borderColor = 'rgba(244, 67, 54, 0.4)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            Logout
          </button>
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
          width: '70px',
          height: '70px',
          boxShadow: '0 6px 25px rgba(62, 144, 231, 0.7)',
          backdropFilter: 'blur(5px)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = '#2d7bd6';
          e.currentTarget.style.transform = 'scale(1.15)';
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
          bottom: '60px',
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
          width: '70px',
          height: '70px',
          boxShadow: '0 6px 25px rgba(62, 144, 231, 0.7)',
          backdropFilter: 'blur(5px)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = '#2d7bd6';
          e.currentTarget.style.transform = 'scale(1.15)';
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
        ref={scrollRef}
        style={{
          width: '100%',
          maxWidth: '900px',
          background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.98), rgba(240, 248, 255, 0.95))',
          borderRadius: '25px',
          boxShadow: '0 30px 80px rgba(62, 144, 231, 0.25)',
          padding: '40px',
          marginTop: '100px',
          marginBottom: '40px',
          border: '3px solid rgba(187, 222, 251, 0.8)',
          backdropFilter: 'blur(15px)',
          maxHeight: '75vh',
          overflowY: 'auto',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '8px',
          background: 'linear-gradient(90deg, #3e90e7, #5aa1f0, #8bc2ff)',
          borderTopLeftRadius: '25px',
          borderTopRightRadius: '25px'
        }} />

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
          marginBottom: '30px',
          paddingBottom: '20px',
          borderBottom: '2px solid #e3f2fd',
          paddingTop: '10px'
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '3px solid #3e90e7',
            boxShadow: '0 4px 15px rgba(62, 144, 231, 0.3)',
            background: 'white'
          }}>
            <img 
              src={doctor.image} 
              alt={doctor.name}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />
          </div>
          <div>
            <h3 style={{ 
              color: '#0d47a1', 
              margin: '0 0 5px 0',
              fontSize: '22px',
              fontWeight: '700'
            }}>{doctor.name}</h3>
            <p style={{ 
              color: '#546e7a', 
              margin: '0', 
              fontSize: '15px',
              fontWeight: '500'
            }}>{doctor.specialization}</p>
            <p style={{ 
              color: '#2e7d32', 
              margin: '5px 0 0 0', 
              fontSize: '14px', 
              fontWeight: 'bold',
              background: 'rgba(76, 175, 80, 0.1)',
              padding: '4px 12px',
              borderRadius: '12px',
              display: 'inline-block'
            }}>
              {doctor.availability}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
        
          <div style={{
            background: '#3e90e7',
            borderRadius: '18px',
            padding: '30px',
            marginBottom: '30px',
            border: '3px solid rgba(255, 255, 255, 0.3)',
            boxShadow: '0 10px 30px rgba(62, 144, 231, 0.2)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '6px',
              height: '100%',
              background: 'linear-gradient(180deg, #2d7bd6, #4a9cf5)'
            }} />
            
            <h3 style={{
              color: 'white',
              fontSize: '20px',
              marginBottom: '25px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontWeight: '700'
            }}>
              <span style={{
                background: 'rgba(255, 255, 255, 0.2)',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '18px',
                boxShadow: '0 4px 10px rgba(255, 255, 255, 0.2)'
              }}>👤</span>
              Parent/Guardian Information
            </h3>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '25px'
            }}>
              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '10px',
                  color: 'white',
                  fontWeight: '600',
                  fontSize: '15px'
                }}>
                  Parent Name *
                </label>
                <input
                  type="text"
                  name="parentName"
                  value={formData.parentName}
                  onChange={handleInputChange}
                  required
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                    borderRadius: '12px',
                    fontSize: '16px',
                    outline: 'none',
                    transition: 'all 0.3s',
                    background: 'rgba(255, 255, 255, 0.95)',
                    boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.05)'
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'white';
                    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255, 255, 255, 0.2)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                    e.currentTarget.style.boxShadow = 'inset 0 2px 4px rgba(0, 0, 0, 0.05)';
                  }}
                />
              </div>

              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '10px',
                  color: 'white',
                  fontWeight: '600',
                  fontSize: '15px'
                }}>
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="parentPhone"
                  value={formData.parentPhone}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., 0123456789"
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                    borderRadius: '12px',
                    fontSize: '16px',
                    outline: 'none',
                    transition: 'all 0.3s',
                    background: 'rgba(255, 255, 255, 0.95)',
                    boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.05)'
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'white';
                    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255, 255, 255, 0.2)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                    e.currentTarget.style.boxShadow = 'inset 0 2px 4px rgba(0, 0, 0, 0.05)';
                  }}
                />
              </div>

              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '10px',
                  color: 'white',
                  fontWeight: '600',
                  fontSize: '15px'
                }}>
                  Email Address *
                </label>
                <input
                  type="email"
                  name="parentEmail"
                  value={formData.parentEmail}
                  onChange={handleInputChange}
                  required
                  placeholder="email@example.com"
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                    borderRadius: '12px',
                    fontSize: '16px',
                    outline: 'none',
                    transition: 'all 0.3s',
                    background: 'rgba(255, 255, 255, 0.95)',
                    boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.05)'
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'white';
                    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255, 255, 255, 0.2)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                    e.currentTarget.style.boxShadow = 'inset 0 2px 4px rgba(0, 0, 0, 0.05)';
                  }}
                />
              </div>
            </div>
          </div>

         
          <div style={{
            background: '#3e90e7',
            borderRadius: '18px',
            padding: '30px',
            marginBottom: '30px',
            border: '3px solid rgba(255, 255, 255, 0.3)',
            boxShadow: '0 10px 30px rgba(62, 144, 231, 0.2)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '6px',
              height: '100%',
              background: 'linear-gradient(180deg, #2d7bd6, #4a9cf5)'
            }} />
            
            <h3 style={{
              color: 'white',
              fontSize: '20px',
              marginBottom: '25px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontWeight: '700'
            }}>
              <span style={{
                background: 'rgba(255, 255, 255, 0.2)',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '18px',
                boxShadow: '0 4px 10px rgba(255, 255, 255, 0.2)'
              }}>📅</span>
              Appointment Details
            </h3>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '25px',
              marginBottom: '25px'
            }}>
              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '10px',
                  color: 'white',
                  fontWeight: '600',
                  fontSize: '15px'
                }}>
                  Appointment Date *
                </label>
                <input
                  type="date"
                  name="appointmentDate"
                  value={formData.appointmentDate}
                  onChange={handleInputChange}
                  required
                  min={new Date().toISOString().split('T')[0]}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                    borderRadius: '12px',
                    fontSize: '16px',
                    outline: 'none',
                    transition: 'all 0.3s',
                    background: 'rgba(255, 255, 255, 0.95)',
                    boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.05)'
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'white';
                    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255, 255, 255, 0.2)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                    e.currentTarget.style.boxShadow = 'inset 0 2px 4px rgba(0, 0, 0, 0.05)';
                  }}
                />
              </div>

              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '10px',
                  color: 'white',
                  fontWeight: '600',
                  fontSize: '15px'
                }}>
                  Appointment Time *
                </label>
                <select
                  name="appointmentTime"
                  value={formData.appointmentTime}
                  onChange={handleInputChange}
                  required
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                    borderRadius: '12px',
                    fontSize: '16px',
                    outline: 'none',
                    transition: 'all 0.3s',
                    background: 'rgba(255, 255, 255, 0.95)',
                    boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.05)',
                    appearance: 'none',
                    backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'%233e90e7\'%3e%3cpath d=\'M7 10l5 5 5-5z\'/%3e%3c/svg%3e")',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 16px center',
                    backgroundSize: '20px'
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'white';
                    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255, 255, 255, 0.2)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                    e.currentTarget.style.boxShadow = 'inset 0 2px 4px rgba(0, 0, 0, 0.05)';
                  }}
                >
                  <option value="">Select Time</option>
                  {generateTimeSlots().map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '10px',
                  color: 'white',
                  fontWeight: '600',
                  fontSize: '15px'
                }}>
                  Appointment Type *
                </label>
                <select
                  name="appointmentType"
                  value={formData.appointmentType}
                  onChange={handleInputChange}
                  required
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                    borderRadius: '12px',
                    fontSize: '16px',
                    outline: 'none',
                    transition: 'all 0.3s',
                    background: 'rgba(255, 255, 255, 0.95)',
                    boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.05)',
                    appearance: 'none',
                    backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'%233e90e7\'%3e%3cpath d=\'M7 10l5 5 5-5z\'/%3e%3c/svg%3e")',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 16px center',
                    backgroundSize: '20px'
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'white';
                    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255, 255, 255, 0.2)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                    e.currentTarget.style.boxShadow = 'inset 0 2px 4px rgba(0, 0, 0, 0.05)';
                  }}
                >
                  <option value="in-person">In-Person Visit</option>
                  <option value="virtual">Virtual Consultation</option>
                  <option value="follow-up">Follow-up Visit</option>
                </select>
              </div>
            </div>

            <div>
              <label style={{
                display: 'block',
                marginBottom: '10px',
                color: 'white',
                fontWeight: '600',
                fontSize: '15px'
              }}>
                Reason for Visit *
              </label>
              <textarea
                name="reason"
                value={formData.reason}
                onChange={handleInputChange}
                required
                rows="3"
                placeholder="Please describe the reason for the appointment"
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '12px',
                  fontSize: '16px',
                  outline: 'none',
                  transition: 'all 0.3s',
                  background: 'rgba(255, 255, 255, 0.95)',
                  boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.05)',
                  resize: 'vertical',
                  minHeight: '100px'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = 'white';
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255, 255, 255, 0.2)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                  e.currentTarget.style.boxShadow = 'inset 0 2px 4px rgba(0, 0, 0, 0.05)';
                }}
              />
            </div>
          </div>

         
          <div style={{
            background: '#3e90e7',
            borderRadius: '18px',
            padding: '30px',
            marginBottom: '30px',
            border: '3px solid rgba(255, 255, 255, 0.3)',
            boxShadow: '0 10px 30px rgba(62, 144, 231, 0.2)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '6px',
              height: '100%',
              background: 'linear-gradient(180deg, #2d7bd6, #4a9cf5)'
            }} />
            
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '25px'
            }}>
              <h3 style={{
                color: 'white',
                fontSize: '20px',
                margin: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontWeight: '700'
              }}>
                <span style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '18px',
                  boxShadow: '0 4px 10px rgba(255, 255, 255, 0.2)'
                }}>👶</span>
                Children Information ({formData.children.length} child{formData.children.length !== 1 ? 'ren' : ''})
              </h3>
              
              <button
                type="button"
                onClick={addChild}
                style={{
                  background: 'rgba(255, 255, 255, 0.95)',
                  color: '#3e90e7',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  padding: '12px 24px',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontWeight: '600',
                  transition: 'all 0.3s ease',
                  fontSize: '15px',
                  boxShadow: '0 4px 15px rgba(255, 255, 255, 0.3)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'white';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(255, 255, 255, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.95)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(255, 255, 255, 0.3)';
                }}
              >
                <span style={{ fontSize: '20px', fontWeight: 'bold' }}>+</span> Add Another Child
              </button>
            </div>

            {formData.children.map((child, index) => (
              <div 
                key={child.id}
                style={{
                  background: 'rgba(255, 255, 255, 0.95)',
                  borderRadius: '15px',
                  padding: '25px',
                  marginBottom: '20px',
                  border: '2px solid rgba(255, 255, 255, 0.4)',
                  boxShadow: '0 8px 25px rgba(255, 255, 255, 0.1)',
                  position: 'relative',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 12px 35px rgba(255, 255, 255, 0.15)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {formData.children.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeChild(child.id)}
                    style={{
                      position: 'absolute',
                      top: '15px',
                      right: '15px',
                      background: '#3e90e7',
                      color: 'white',
                      border: '2px solid rgba(255, 255, 255, 0.3)',
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '20px',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 4px 10px rgba(62, 144, 231, 0.3)',
                      zIndex: 1
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#2d7bd6';
                      e.currentTarget.style.transform = 'scale(1.15)';
                      e.currentTarget.style.boxShadow = '0 6px 20px rgba(62, 144, 231, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = '#3e90e7';
                      e.currentTarget.style.transform = 'scale(1)';
                      e.currentTarget.style.boxShadow = '0 4px 10px rgba(62, 144, 231, 0.3)';
                    }}
                  >
                    ×
                  </button>
                )}

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '20px',
                  paddingBottom: '15px',
                  borderBottom: '2px solid rgba(62, 144, 231, 0.2)'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: '#3e90e7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 'bold',
                    fontSize: '18px',
                    boxShadow: '0 4px 10px rgba(62, 144, 231, 0.3)'
                  }}>
                    {index + 1}
                  </div>
                  <h4 style={{
                    color: '#3e90e7',
                    margin: 0,
                    fontSize: '18px',
                    fontWeight: '600'
                  }}>
                    Child {index + 1}
                  </h4>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '20px'
                }}>
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: '#3e90e7',
                      fontSize: '14px',
                      fontWeight: '500'
                    }}>
                      Child's Name *
                    </label>
                    <input
                      type="text"
                      value={child.name}
                      onChange={(e) => handleChildChange(child.id, 'name', e.target.value)}
                      required
                      placeholder="Full name"
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        border: '2px solid rgba(62, 144, 231, 0.3)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        outline: 'none',
                        transition: 'all 0.3s',
                        background: 'rgba(255, 255, 255, 0.95)'
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = '#3e90e7';
                        e.currentTarget.style.boxShadow = '0 0 0 3px rgba(62, 144, 231, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(62, 144, 231, 0.3)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    />
                  </div>

                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: '#3e90e7',
                      fontSize: '14px',
                      fontWeight: '500'
                    }}>
                      Age *
                    </label>
                    <input
                      type="number"
                      value={child.age}
                      onChange={(e) => handleChildChange(child.id, 'age', e.target.value)}
                      required
                      min="0"
                      max="18"
                      placeholder="Years"
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        border: '2px solid rgba(62, 144, 231, 0.3)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        outline: 'none',
                        transition: 'all 0.3s',
                        background: 'rgba(255, 255, 255, 0.95)'
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = '#3e90e7';
                        e.currentTarget.style.boxShadow = '0 0 0 3px rgba(62, 144, 231, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(62, 144, 231, 0.3)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    />
                  </div>

                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: '#3e90e7',
                      fontSize: '14px',
                      fontWeight: '500'
                    }}>
                      Gender *
                    </label>
                    <select
                      value={child.gender}
                      onChange={(e) => handleChildChange(child.id, 'gender', e.target.value)}
                      required
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        border: '2px solid rgba(62, 144, 231, 0.3)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        outline: 'none',
                        transition: 'all 0.3s',
                        background: 'rgba(255, 255, 255, 0.95)',
                        appearance: 'none',
                        backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'%233e90e7\'%3e%3cpath d=\'M7 10l5 5 5-5z\'/%3e%3c/svg%3e")',
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 14px center',
                        backgroundSize: '18px'
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = '#3e90e7';
                        e.currentTarget.style.boxShadow = '0 0 0 3px rgba(62, 144, 231, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(62, 144, 231, 0.3)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>

                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: '#3e90e7',
                      fontSize: '14px',
                      fontWeight: '500'
                    }}>
                      Weight (kg)
                    </label>
                    <input
                      type="number"
                      value={child.weight}
                      onChange={(e) => handleChildChange(child.id, 'weight', e.target.value)}
                      step="0.1"
                      min="0"
                      placeholder="Optional"
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        border: '2px solid rgba(62, 144, 231, 0.3)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        outline: 'none',
                        transition: 'all 0.3s',
                        background: 'rgba(255, 255, 255, 0.95)'
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = '#3e90e7';
                        e.currentTarget.style.boxShadow = '0 0 0 3px rgba(62, 144, 231, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(62, 144, 231, 0.3)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    />
                  </div>

                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: '#3e90e7',
                      fontSize: '14px',
                      fontWeight: '500'
                    }}>
                      Height (cm)
                    </label>
                    <input
                      type="number"
                      value={child.height}
                      onChange={(e) => handleChildChange(child.id, 'height', e.target.value)}
                      min="0"
                      placeholder="Optional"
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        border: '2px solid rgba(62, 144, 231, 0.3)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        outline: 'none',
                        transition: 'all 0.3s',
                        background: 'rgba(255, 255, 255, 0.95)'
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = '#3e90e7';
                        e.currentTarget.style.boxShadow = '0 0 0 3px rgba(62, 144, 231, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(62, 144, 231, 0.3)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    />
                  </div>

                  <div style={{ gridColumn: '1 / -1' }}>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: '#3e90e7',
                      fontSize: '14px',
                      fontWeight: '500'
                    }}>
                      Medical History
                    </label>
                    <textarea
                      value={child.medicalHistory}
                      onChange={(e) => handleChildChange(child.id, 'medicalHistory', e.target.value)}
                      rows="2"
                      placeholder="Any known allergies, previous conditions, or medical history"
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        border: '2px solid rgba(62, 144, 231, 0.3)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        outline: 'none',
                        transition: 'all 0.3s',
                        background: 'rgba(255, 255, 255, 0.95)',
                        resize: 'vertical'
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = '#3e90e7';
                        e.currentTarget.style.boxShadow = '0 0 0 3px rgba(62, 144, 231, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(62, 144, 231, 0.3)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    />
                  </div>

                  <div style={{ gridColumn: '1 / -1' }}>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: '#3e90e7',
                      fontSize: '14px',
                      fontWeight: '500'
                    }}>
                      Current Symptoms
                    </label>
                    <textarea
                      value={child.currentSymptoms}
                      onChange={(e) => handleChildChange(child.id, 'currentSymptoms', e.target.value)}
                      rows="2"
                      placeholder="Describe current symptoms, duration, and severity"
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        border: '2px solid rgba(62, 144, 231, 0.3)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        outline: 'none',
                        transition: 'all 0.3s',
                        background: 'rgba(255, 255, 255, 0.95)',
                        resize: 'vertical'
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = '#3e90e7';
                        e.currentTarget.style.boxShadow = '0 0 0 3px rgba(62, 144, 231, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(62, 144, 231, 0.3)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          
          <div style={{
            background: '#3e90e7',
            borderRadius: '18px',
            padding: '30px',
            textAlign: 'center',
            border: '3px solid rgba(255, 255, 255, 0.3)',
            boxShadow: '0 15px 40px rgba(62, 144, 231, 0.2)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '5px',
              background: 'linear-gradient(90deg, #2d7bd6, #3e90e7, #5aa1f0)'
            }} />
            
            <h3 style={{
              color: 'white',
              fontSize: '22px',
              marginBottom: '20px',
              fontWeight: '700',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px'
            }}>
              <span style={{
                background: 'rgba(255, 255, 255, 0.2)',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '20px',
                boxShadow: '0 4px 10px rgba(255, 255, 255, 0.2)'
              }}>;)</span>
              Review and Confirm Appointment
            </h3>
            
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '25px',
              flexWrap: 'wrap',
              marginBottom: '20px'
            }}>
              <button
                type="submit"
                disabled={isSubmitting}
                style={{
                  padding: '16px 45px',
                  background: isSubmitting 
                    ? 'rgba(255, 255, 255, 0.5)' 
                    : 'rgba(255, 255, 255, 0.95)',
                  color: '#3e90e7',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '14px',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '12px',
                  transition: 'all 0.3s ease',
                  minWidth: '220px',
                  opacity: isSubmitting ? 0.8 : 1,
                  boxShadow: '0 8px 25px rgba(255, 255, 255, 0.3)'
                }}
                onMouseEnter={(e) => {
                  if (!isSubmitting) {
                    e.currentTarget.style.background = 'white';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 15px 35px rgba(255, 255, 255, 0.4)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isSubmitting) {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.95)';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(255, 255, 255, 0.3)';
                  }
                }}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner" style={{
                      border: '3px solid rgba(62, 144, 231, 0.3)',
                      borderTopColor: '#3e90e7'
                    }}></span>
                    Processing...
                  </>
                ) : (
                  <>
                    <span style={{ fontSize: '22px', fontWeight: 'bold' }}></span>
                    Confirm Appointment
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => navigate('/pediatrician')}
                disabled={isSubmitting}
                style={{
                  padding: '16px 45px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: 'white',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '14px',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '12px',
                  transition: 'all 0.3s ease',
                  minWidth: '220px',
                  opacity: isSubmitting ? 0.6 : 1,
                  backdropFilter: 'blur(5px)'
                }}
                onMouseEnter={(e) => {
                  if (!isSubmitting) {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 15px 35px rgba(255, 255, 255, 0.2)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isSubmitting) {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }
                }}
              >
                Cancel
              </button>
            </div>

            <p style={{
              color: 'rgba(255, 255, 255, 0.9)',
              fontSize: '15px',
              marginTop: '25px',
              fontStyle: 'italic',
              background: 'rgba(255, 255, 255, 0.1)',
              padding: '12px 20px',
              borderRadius: '10px',
              border: '1px dashed rgba(255, 255, 255, 0.3)'
            }}>
              📧 You will receive a confirmation email and SMS with appointment details
            </p>
          </div>
        </form>
      </div>

      <style>
        {`
          @keyframes slideDown {
            from {
              transform: translate(-50%, -100%);
              opacity: 0;
            }
            to {
              transform: translate(-50%, 0);
              opacity: 1;
            }
          }
          
          .spinner {
            display: inline-block;
            width: 22px;
            height: 22px;
            border-radius: 50%;
            animation: spin 1s ease-in-out infinite;
          }
          
          @keyframes spin {
            to { transform: rotate(360deg); }
          }

        
          ::-webkit-scrollbar {
            width: 10px;
          }
          
          ::-webkit-scrollbar-track {
            background: rgba(187, 222, 251, 0.3);
            border-radius: 10px;
          }
          
          ::-webkit-scrollbar-thumb {
            background: #3e90e7;
            border-radius: 10px;
          }
          
          ::-webkit-scrollbar-thumb:hover {
            background: #2d7bd6;
          }
        `}
      </style>
    </div>
  );
}

export default BookAppointmentPage;