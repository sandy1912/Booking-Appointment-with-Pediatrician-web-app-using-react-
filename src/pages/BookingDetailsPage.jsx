import React, { useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import backgroundImage from '../assets/ped7.jpg';

function BookingDetailsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const scrollRef = useRef(null);
  const { appointmentData } = location.state || {};

  const getAppointmentData = () => {
    if (appointmentData) return appointmentData;
    
    const stored = localStorage.getItem('lastAppointment');
    if (stored) {
      return JSON.parse(stored);
    }
    
    return null;
  };

  const appointment = getAppointmentData();

  if (!appointment) {
    navigate('/pediatrician');
    return null;
  }

  const { doctor, parentName, parentPhone, parentEmail, appointmentDate, appointmentTime, appointmentType, reason, children, id, status } = appointment;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    return timeString;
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
        
        <div style={{ textAlign: 'center' }}>
          <h2 style={{
            color: 'white',
            margin: 0,
            fontSize: '24px',
            fontWeight: '700',
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
          }}>
            Appointment Confirmation
          </h2>
          <p style={{
            color: 'rgba(255, 255, 255, 0.9)',
            margin: '5px 0 0 0',
            fontSize: '14px',
            fontWeight: '500'
          }}>
            Appointment ID: {id}
          </p>
        </div>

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
          background: '#008000',
          borderRadius: '18px',
          padding: '30px',
          marginBottom: '30px',
          border: '3px solid rgba(255, 255, 255, 0.3)',
          boxShadow: '0 10px 30px rgba(62, 144, 231, 0.2)',
          position: 'relative',
          overflow: 'hidden',
          textAlign: 'center'
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '6px',
            height: '100%',
            background: '#008000 '
          }} />
          
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            color: 'white',
            fontSize: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px auto',
            border: '3px solid rgba(255, 255, 255, 0.3)',
            boxShadow: '0 5px 15px rgba(255, 255, 255, 0.2)'
          }}>
            ;)
          </div>
          
          <h2 style={{
            color: 'white',
            fontSize: '28px',
            marginBottom: '12px',
            fontWeight: '700'
          }}>
            Appointment Confirmed!
          </h2>
          
          <p style={{ 
            color: 'rgba(255, 255, 255, 0.95)', 
            fontSize: '16px',
            marginBottom: '25px' 
          }}>
            Your appointment has been successfully booked with Dr. {doctor.name}
          </p>
          
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            borderRadius: '15px',
            padding: '20px',
            display: 'inline-block',
            border: '2px solid rgba(255, 255, 255, 0.3)'
          }}>
            <div style={{ 
              color: 'rgba(255, 255, 255, 0.9)', 
              fontWeight: '600', 
              fontSize: '14px',
              marginBottom: '10px'
            }}>
              Appointment ID
            </div>
            <div style={{ 
              color: 'white', 
              fontSize: '24px', 
              fontWeight: 'bold',
              letterSpacing: '1px'
            }}>
              {id}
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
            }}>👨‍⚕️</span>
            Doctor Information
          </h3>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            paddingBottom: '20px',
            borderBottom: '2px solid rgba(255, 255, 255, 0.2)'
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              overflow: 'hidden',
              border: '3px solid white',
              boxShadow: '0 4px 15px rgba(255, 255, 255, 0.3)'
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
            <div style={{ flex: 1 }}>
              <h4 style={{ 
                color: 'white', 
                margin: '0 0 8px 0',
                fontSize: '20px',
                fontWeight: '600'
              }}>
                {doctor.name}
              </h4>
              <p style={{ 
                color: 'rgba(255, 255, 255, 0.9)', 
                margin: '0 0 8px 0', 
                fontSize: '16px',
                fontWeight: '500'
              }}>
                {doctor.specialization}
              </p>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                color: 'white',
                padding: '8px 16px',
                borderRadius: '20px',
                fontSize: '14px',
                fontWeight: '600',
                border: '1px solid rgba(255, 255, 255, 0.3)'
              }}>
                <span style={{ fontSize: '16px' }}></span>
                {doctor.availability}
              </div>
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
                Date
              </label>
              <div style={{
                width: '100%',
                padding: '14px 16px',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '12px',
                fontSize: '16px',
                background: 'rgba(255, 255, 255, 0.95)',
                color: '#3e90e7',
                fontWeight: '500'
              }}>
                {formatDate(appointmentDate)}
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
                Time
              </label>
              <div style={{
                width: '100%',
                padding: '14px 16px',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '12px',
                fontSize: '16px',
                background: 'rgba(255, 255, 255, 0.95)',
                color: '#3e90e7',
                fontWeight: '500'
              }}>
                {formatTime(appointmentTime)}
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
                Type
              </label>
              <div style={{
                width: '100%',
                padding: '14px 16px',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '12px',
                fontSize: '16px',
                background: 'rgba(255, 255, 255, 0.95)',
                color: '#3e90e7',
                fontWeight: '500',
                textAlign: 'center'
              }}>
                {appointmentType === 'in-person' ? ' In-Person Visit' : 
                 appointmentType === 'virtual' ? ' Virtual Consultation' : ' Follow-up Visit'}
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
                Status
              </label>
              <div style={{
                width: '100%',
                padding: '14px 16px',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '12px',
                fontSize: '16px',
                background: '#008000',
                color: 'white',
                fontWeight: '500',
                textAlign: 'center'
              }}>
                 {status.charAt(0).toUpperCase() + status.slice(1)}
              </div>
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
              Reason for Visit
            </label>
            <div style={{
              width: '100%',
              padding: '14px 16px',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '12px',
              fontSize: '16px',
              background: 'rgba(255, 255, 255, 0.95)',
              color: '#3e90e7',
              lineHeight: '1.6',
              minHeight: '60px'
            }}>
              {reason}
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
            }}>👨‍👩‍👧‍👦</span>
            Parent Information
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
                Name
              </label>
              <div style={{
                width: '100%',
                padding: '14px 16px',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '12px',
                fontSize: '16px',
                background: 'rgba(255, 255, 255, 0.95)',
                color: '#3e90e7'
              }}>
                {parentName}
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
                Phone
              </label>
              <div style={{
                width: '100%',
                padding: '14px 16px',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '12px',
                fontSize: '16px',
                background: 'rgba(255, 255, 255, 0.95)',
                color: '#3e90e7'
              }}>
                {parentPhone}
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
                Email
              </label>
              <div style={{
                width: '100%',
                padding: '14px 16px',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '12px',
                fontSize: '16px',
                background: 'rgba(255, 255, 255, 0.95)',
                color: '#3e90e7'
              }}>
                {parentEmail}
              </div>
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
            }}>👶</span>
            Children Information ({children.length} child{children.length !== 1 ? 'ren' : ''})
          </h3>
          
          {children.map((child, index) => (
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
                  Child {index + 1}: {child.name}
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
                    Age
                  </label>
                  <div style={{
                    width: '100%',
                    padding: '12px 14px',
                    border: '2px solid rgba(62, 144, 231, 0.3)',
                    borderRadius: '10px',
                    fontSize: '15px',
                    background: 'rgba(255, 255, 255, 0.95)',
                    color: '#3e90e7'
                  }}>
                    {child.age} years
                  </div>
                </div>
                
                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '8px',
                    color: '#3e90e7',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}>
                    Gender
                  </label>
                  <div style={{
                    width: '100%',
                    padding: '12px 14px',
                    border: '2px solid rgba(62, 144, 231, 0.3)',
                    borderRadius: '10px',
                    fontSize: '15px',
                    background: 'rgba(255, 255, 255, 0.95)',
                    color: '#3e90e7'
                  }}>
                    {child.gender === 'male' ? 'Male' : 'Female'}
                  </div>
                </div>
                
                {child.weight && (
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: '#3e90e7',
                      fontSize: '14px',
                      fontWeight: '500'
                    }}>
                      Weight
                    </label>
                    <div style={{
                      width: '100%',
                      padding: '12px 14px',
                      border: '2px solid rgba(62, 144, 231, 0.3)',
                      borderRadius: '10px',
                      fontSize: '15px',
                      background: 'rgba(255, 255, 255, 0.95)',
                      color: '#3e90e7'
                    }}>
                      {child.weight} kg
                    </div>
                  </div>
                )}
                
                {child.height && (
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: '#3e90e7',
                      fontSize: '14px',
                      fontWeight: '500'
                    }}>
                      Height
                    </label>
                    <div style={{
                      width: '100%',
                      padding: '12px 14px',
                      border: '2px solid rgba(62, 144, 231, 0.3)',
                      borderRadius: '10px',
                      fontSize: '15px',
                      background: 'rgba(255, 255, 255, 0.95)',
                      color: '#3e90e7'
                    }}>
                      {child.height} cm
                    </div>
                  </div>
                )}
                
                {child.medicalHistory && (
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
                    <div style={{
                      width: '100%',
                      padding: '12px 14px',
                      border: '2px solid rgba(62, 144, 231, 0.3)',
                      borderRadius: '10px',
                      fontSize: '15px',
                      background: 'rgba(255, 255, 255, 0.95)',
                      color: '#3e90e7',
                      lineHeight: '1.5',
                      minHeight: '60px'
                    }}>
                      {child.medicalHistory}
                    </div>
                  </div>
                )}
                
                {child.currentSymptoms && (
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
                    <div style={{
                      width: '100%',
                      padding: '12px 14px',
                      border: '2px solid rgba(62, 144, 231, 0.3)',
                      borderRadius: '10px',
                      fontSize: '15px',
                      background: 'rgba(255, 255, 255, 0.95)',
                      color: '#3e90e7',
                      lineHeight: '1.5',
                      minHeight: '60px'
                    }}>
                      {child.currentSymptoms}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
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
            }}>!!</span>
            Important Notes
          </h3>
          
          <ul style={{ 
            color: 'rgba(255, 255, 255, 0.95)', 
            fontSize: '15px', 
            margin: 0, 
            paddingLeft: '20px',
            lineHeight: '1.8'
          }}>
            <li style={{ marginBottom: '12px' }}>
              <strong>Arrival Time:</strong> Please arrive 15 minutes before your appointment time
            </li>
            <li style={{ marginBottom: '12px' }}>
              <strong>Documents:</strong> Bring your child's vaccination records and any previous medical reports
            </li>
            <li style={{ marginBottom: '12px' }}>
              <strong>Cancellation:</strong> Please cancel or reschedule at least 24 hours in advance
            </li>
            <li style={{ marginBottom: '12px' }}>
              <strong>Virtual Appointments:</strong> You will receive a Zoom link 30 minutes before the appointment
            </li>
            <li>
              <strong>Emergency:</strong> For emergencies, call 123-456-7890
            </li>
          </ul>
        </div>

       
        <div style={{
          background: '#3e90e7',
          borderRadius: '18px',
          padding: '30px',
          textAlign: 'center',
          border: '3px solid rgba(255, 255, 255, 0.3)',
          boxShadow: '0 10px 30px rgba(62, 144, 231, 0.2)',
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
            fontWeight: '700'
          }}>
            Confirmation Email Sent
          </h3>
          
          <p style={{
            color: 'rgba(255, 255, 255, 0.9)',
            fontSize: '16px',
            marginBottom: '25px',
            lineHeight: '1.6'
          }}>
            A confirmation email has been sent to <strong>{parentEmail}</strong> with all appointment details.
          </p>
          
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '25px',
            flexWrap: 'wrap',
            marginBottom: '20px'
          }}>
            <button
              type="button"
              onClick={() => navigate('/pediatrician')}
              style={{
                padding: '16px 45px',
                background: 'rgba(255, 255, 255, 0.95)',
                color: '#3e90e7',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '14px',
                fontSize: '18px',
                fontWeight: 'bold',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                transition: 'all 0.3s ease',
                minWidth: '220px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'white';
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 15px 35px rgba(255, 255, 255, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.95)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <span style={{ fontSize: '22px', fontWeight: 'bold' }}>👨‍⚕️</span>
              Book Another Appointment
            </button>

            <button
              type="button"
              onClick={() => navigate('/')}
              style={{
                padding: '16px 45px',
                background: 'rgba(255, 255, 255, 0.1)',
                color: 'white',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '14px',
                fontSize: '18px',
                fontWeight: 'bold',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                transition: 'all 0.3s ease',
                minWidth: '220px',
                backdropFilter: 'blur(5px)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 15px 35px rgba(255, 255, 255, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              Return to Dashboard
            </button>
          </div>
        </div>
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

export default BookingDetailsPage;