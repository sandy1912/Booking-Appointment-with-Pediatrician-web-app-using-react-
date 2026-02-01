import React, { useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import backgroundImage from '../assets/ped7.jpg';

function DoctorDetailsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { doctor } = location.state || {};
  const scrollRef = useRef(null);

         if (!doctor) {
          navigate('/pediatrician');
                 return null;
                      }

              const handleBookAppointment = () => {
      navigate('/book-appointment', { state: { doctor } });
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
      
      <button
             onClick={() => navigate('/pediatrician')}
        style={{
          position: 'fixed',
              top: '20px',
          left: '20px',
               background: 'rgba(62, 144, 231, 0.1)',
          border: '2px solid rgba(255, 255, 255, 0.3)',
          color: 'white',
                fontSize: '16px',
          cursor: 'pointer',
                  padding: '12px 24px',
          fontWeight: 'bold',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          zIndex: 1000,
          borderRadius: '30px',
          transition: 'all 0.3s',
          backdropFilter: 'blur(10px)'
        }}
     onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.5)';
          e.currentTarget.style.transform = 'translateY(-2px)';
        }}
   onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(62, 144, 231, 0.1)';
          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        ← Back to Doctors
      </button>
 
      <button
        onClick={() => navigate('/')}
                  style={{
          position: 'fixed',
          top: '20px',
                  right: '20px',
          background: 'rgba(244, 67, 54, 0.2)',
          border: '2px solid rgba(244, 67, 54, 0.4)',
               color: '#ffcdd2',
          fontSize: '16px',
          cursor: 'pointer',
          padding: '12px 24px',
                   fontWeight: 'bold',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
                 zIndex: 1000,
          borderRadius: '30px',
          transition: 'all 0.3s',
          backdropFilter: 'blur(10px)'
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
        Logout →
      </button>

     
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
        ref={scrollRef}
        style={{
          width: '100%',
          maxWidth: '900px',
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '25px',
          boxShadow: '0 25px 70px rgba(62, 144, 231, 0.3)',
                 padding: '40px',
          marginTop: '80px',
          position: 'relative',
                    border: '3px solid rgba(187, 222, 251, 0.8)',
          backdropFilter: 'blur(10px)',
          maxHeight: '80vh',
          overflowY: 'auto'
        }}
      >
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '30px',
          marginBottom: '40px',
          flexWrap: 'wrap'
        }}>
         
          
          
          
          <div style={{
            width: '180px',
            height: '180px',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '6px solid #3e90e7',
            boxShadow: '0 10px 30px rgba(62, 144, 231, 0.3)',
            flexShrink: 0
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
                        <h1 style={{
                          color: '#3e90e7',
                        fontSize: '36px',
                     fontWeight: 'bold',
                 marginBottom: '10px'
                 }}>
              {doctor.name}
            </h1>
     <div style={{
              backgroundColor: '#3e90e7',
       color: 'white',
              padding: '8px 20px',
          borderRadius: '20px',
              display: 'inline-block',
              fontSize: '18px',
              fontWeight: '600',
              marginBottom: '15px'
            }}>
              {doctor.title}
            </div>



            <div style={{
              backgroundColor: 'rgba(62, 144, 231, 0.1)',
              color: '#3e90e7',
              padding: '10px 25px',
              borderRadius: '20px',
              display: 'inline-block',
              fontSize: '16px',
              fontWeight: '600',
              marginBottom: '20px'
            }}>
              {doctor.specialization}
            </div>





            <div style={{
              backgroundColor: 'rgba(76, 175, 80, 0.9)',
              color: 'white',
              padding: '8px 20px',
              borderRadius: '15px',
              display: 'inline-block',
              fontSize: '16px',
              fontWeight: 'bold',
              boxShadow: '0 4px 15px rgba(76, 175, 80, 0.3)'
            }}>
              {doctor.experience} Experience
            </div>
          </div>
        </div>

       
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '25px',
          marginBottom: '40px'
        }}>
          
                           <div style={{
            backgroundColor: '#3e90e7',
            borderRadius: '18px',
            padding: '25px',
                   border: '3px solid rgba(255, 255, 255, 0.3)',
            boxShadow: '0 10px 30px rgba(62, 144, 231, 0.2)',
            position: 'relative',
            overflow: 'hidden'
                                   }}>
                              <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '5px',
              height: '100%',
              background: 'linear-gradient(180deg, #2d7bd6, #4a9cf5)'
                                       }} />
                                   <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '15px',
              color: 'white'
                                    }}>
              <span style={{ fontSize: '28px', marginRight: '15px' }}></span>
              <h3 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>Education</h3>
                                </div>
            <p style={{
              color: 'rgba(255, 255, 255, 0.95)',
              fontSize: '16px',
              lineHeight: '1.6',
              margin: 0
            }}>
              {doctor.education}
            </p>
                             </div>

         
                              <div style={{
            backgroundColor: '#3e90e7',
               borderRadius: '18px',
            padding: '25px',
            border: '3px solid rgba(255, 255, 255, 0.3)',
                  boxShadow: '0 10px 30px rgba(62, 144, 231, 0.2)',
            position: 'relative',
            overflow: 'hidden'
                             }}>
                            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '5px',
              height: '100%',
              background: 'linear-gradient(180deg, #2d7bd6, #4a9cf5)'
                         }} />
                             <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '15px',
              color: 'white'
            }}>
              <span style={{ fontSize: '28px', marginRight: '15px' }}></span>
              <h3 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>Availability</h3>
                          </div>
            <p style={{
              color: 'rgba(255, 255, 255, 0.95)',
              fontSize: '16px',
              lineHeight: '1.6',
              margin: 0,
              fontWeight: '500'
            }}>
              {doctor.availability}
            </p>
                        </div>

          
                        <div style={{
            backgroundColor: '#3e90e7',
            borderRadius: '18px',
                 padding: '25px',
            border: '3px solid rgba(255, 255, 255, 0.3)',
            boxShadow: '0 10px 30px rgba(62, 144, 231, 0.2)',
            position: 'relative',
            overflow: 'hidden'
          }}>
                      <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '5px',
              height: '100%',
              background: 'linear-gradient(180deg, #2d7bd6, #4a9cf5)'
            }} />
                           <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '15px',
              color: 'white'
                                }}>
              <span style={{ fontSize: '28px', marginRight: '15px' }}></span>
              <h3 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>Rating</h3>
            </div>
                        <div style={{ color: 'rgba(255, 255, 255, 0.95)', fontSize: '16px' }}>
                                <div style={{ marginBottom: '10px', display: 'flex', alignItems: 'center' }}>
                <span style={{ fontWeight: '600', marginRight: '10px' }}>Rating:</span>
                <span style={{ 
                  backgroundColor: 'rgba(255, 193, 7, 0.9)', 
                  color: 'white', 
                  padding: '4px 12px', 
                  borderRadius: '10px',
                  fontWeight: 'bold'
                }}>
                  {doctor.rating}/5
                </span>
                             </div>
                                <div style={{ display: 'flex', alignItems: 'center' }}>
                <span style={{ fontWeight: '600', marginRight: '10px' }}>Patients Treated:</span>
                            <span style={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.2)', 
                  color: 'white', 
                  padding: '4px 12px', 
                  borderRadius: '10px',
                  fontWeight: 'bold',
                  border: '1px solid rgba(255, 255, 255, 0.3)'
                }}>
                  {doctor.patients?.toLocaleString() || '0'}
                </span>
                    </div>
                     </div>
                       </div>
                          </div>

                  <div style={{
          backgroundColor: '#3e90e7',
          borderRadius: '18px',
                padding: '30px',
          marginBottom: '40px',
          border: '3px solid rgba(255, 255, 255, 0.3)',
          boxShadow: '0 10px 30px rgba(62, 144, 231, 0.2)',
          position: 'relative',
          overflow: 'hidden'
                         }}>
                         <div style={{
            position: 'absolute',
                           top: 0,
            left: 0,
            width: '5px',
            height: '100%',
                     background: 'linear-gradient(180deg, #2d7bd6, #4a9cf5)'
          }} />
          <h3 style={{
            color: 'white',
            fontSize: '22px',
            fontWeight: 'bold',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
                         <span></span> About Dr. {doctor.name.split(' ')[1] || doctor.name.split(' ')[2] || ''}
          </h3>
          <p style={{
            color: 'rgba(255, 255, 255, 0.95)',
            fontSize: '16px',
            lineHeight: '1.8',
            margin: 0
          }}>
            {doctor.description}
          </p>
        </div>

                            <div style={{
          backgroundColor: '#3e90e7',
          borderRadius: '20px',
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
            width: '5px',
            height: '100%',
            background: 'linear-gradient(180deg, #2d7bd6, #4a9cf5)'
          }} />
          <h3 style={{
            color: 'white',
            fontSize: '24px',
            fontWeight: 'bold',
            marginBottom: '15px'
          }}>
            Ready to Book an Appointment?
          </h3>
          <p style={{
            color: 'rgba(255, 255, 255, 0.9)',
            fontSize: '16px',
            marginBottom: '25px',
            lineHeight: '1.6'
          }}>
            Book a consultation with {doctor.name} for expert pediatric care. 
            Select your preferred date and time for the appointment.
          </p>
          
                     <button
            onClick={handleBookAppointment}
            style={{
              padding: '18px 50px',
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              color: '#3e90e7',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '15px',
                           fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.3s',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '15px',
              boxShadow: '0 8px 25px rgba(255, 255, 255, 0.3)'
            }}
                                 onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'white';
                            e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(255, 255, 255, 0.6)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
                             e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(255, 255, 255, 0.3)';
            }}
          >
            <span style={{ fontSize: '24px' }}></span>
            Book Appointment with {doctor.name.split(' ')[1] || ''}
          </button>
          
          <p style={{
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: '14px',
            marginTop: '20px',
            fontStyle: 'italic'
          }}>
            Average wait time: 1-2 days • Emergency appointments available
          </p>
        </div>

       
                          <div style={{
          marginTop: '30px',
          padding: '20px',
          backgroundColor: '#3e90e7',
          borderRadius: '15px',
          border: '3px solid rgba(255, 255, 255, 0.3)',
          boxShadow: '0 10px 30px rgba(62, 144, 231, 0.2)'
                            }}>
                             <div style={{
            display: 'flex',
            justifyContent: 'space-around',
            flexWrap: 'wrap',
            gap: '20px'
          }}>
                                       <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', color: 'white', marginBottom: '8px', fontWeight: 'bold' }}>1</div>
                      <div style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.9)' }}>In-person & Virtual</div>
                                      </div>
            <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '24px', color: 'white', marginBottom: '8px', fontWeight: 'bold' }}>2</div>
              <div style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.9)' }}>Insurance Accepted</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', color: 'white', marginBottom: '8px', fontWeight: 'bold' }}>3</div>
              <div style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.9)' }}>Child-Friendly Environment</div>
            </div>
                                  <div style={{ textAlign: 'center' }}>
                               <div style={{ fontSize: '24px', color: 'white', marginBottom: '8px', fontWeight: 'bold' }}>4</div>
              <div style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.9)' }}>Follow-up Support</div>
                                     </div>
          </div>
                       </div>
      </div>

      <style>
        {`
        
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

export default DoctorDetailsPage;