/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import backgroundImage from '../assets/ped7.jpg'; 
import drMalakImage from '../assets/doctor1.jpg'; 
import drRababImage from '../assets/dr2.jpg';
import drRehamImage from '../assets/dr 3.jpg';
import cardBackground from '../assets/ped7.jpg'; 

function PediatricianPage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const cardsContainerRef = useRef(null);
  
  const pediatricians = [
    {
      id: 1, name: 'Dr. Malak Aziz', title: 'Senior Pediatrician', specialization: 'Neonatology & Child Development', experience: '15 years',  education: 'MD, Pediatrics - Cairo University',
      availability: 'Mon, Wed, Fri: 9 AM - 5 PM',rating: 4.9, patients: 2500, image: drMalakImage,
      description: 'Specialized in newborn care and child development disorders. Expert in vaccination schedules and growth monitoring.'
    },
    
    
    { id: 2, name: 'Dr. Rabab Gamal', title: 'Pediatric Cardiologist', specialization: 'Pediatric Heart Specialist',experience: '12 years',
      education: 'MD, Cardiology - Ain Shams University',availability: 'Tue, Thu, Sat: 10 AM - 6 PM',rating: 4.8,
      patients: 1800, image: drRababImage, description: 'Expert in congenital heart diseases and pediatric echocardiography. Provides comprehensive cardiac care for children.'
    },
    {
      id: 3, name: 'Dr. Reham El Bana', title: 'Pediatric Neurologist', specialization: 'Child Neurology & Development', experience: '10 years',
    education: 'MD, Neurology - Alexandria University', availability: 'Mon-Fri: 8 AM - 4 PM', rating: 4.7, patients: 1500, image: drRehamImage,
      description: 'Specialized in neurological disorders in children including epilepsy, autism, and developmental delays.'
    }
  ];



  const [filteredPediatricians, setFilteredPediatricians] = useState(pediatricians);

  useEffect(() => {if (searchTerm.trim() === '') { setFilteredPediatricians(pediatricians);
    } else {
      const filtered = pediatricians.filter(doctor =>
        doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) || doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase()) || doctor.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredPediatricians(filtered);
    }
  }, [searchTerm]);

  const handleViewDetails = (doctor) => { navigate('/doctor-details', { state: { doctor } }); };
   const handleSearchChange = (e) => { setSearchTerm(e.target.value);
  };

  const handleSearchClear = () => { setSearchTerm('');
  };

 
  const scrollUp = () => {if (cardsContainerRef.current) { cardsContainerRef.current.scrollBy({ top: -300, behavior: 'smooth' });
    }
  };

  const scrollDown = () => {if (cardsContainerRef.current) {  cardsContainerRef.current.scrollBy({ top: 300, behavior: 'smooth' });
    }
  };

  return ( <div style={{   minHeight: '100vh',width: '100vw', display: 'flex',
      flexDirection: 'column',alignItems: 'center', backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover',
  backgroundPosition: 'center',  backgroundRepeat: 'no-repeat',  padding: '20px',  position: 'relative',
    }}>
      
 <button  onClick={() => navigate(-1)}
   style={{  position: 'fixed',  top: '20px',
     left: '20px',  background: 'rgba(62, 144, 231, 0.1)',  border: '2px solid rgba(255, 255, 255, 0.3)',
     color: 'white',  fontSize: '16px',  cursor: 'pointer',  padding: '12px 24px',  fontWeight: 'bold',
          display: 'flex', alignItems: 'center',  gap: '8px',
          zIndex: 1000,  borderRadius: '30px', transition: 'all 0.3s', backdropFilter: 'blur(10px)'
        }}
   onMouseEnter={(e) => {
    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.5)';   e.currentTarget.style.transform = 'translateY(-2px)';
        }}
    onMouseLeave={(e) => {  e.currentTarget.style.backgroundColor = 'rgba(62, 144, 231, 0.1)';  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
       e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        ← Back
      </button>

      <button
onClick={() => navigate('/')}
      style={{
          position: 'fixed', top: '20px',  right: '20px',  background: 'rgba(244, 67, 54, 0.2)',
           border: '2px solid rgba(244, 67, 54, 0.4)',  color: '#ffcdd2', fontSize: '16px',
         cursor: 'pointer',  padding: '12px 24px',
          fontWeight: 'bold',  display: 'flex',
          alignItems: 'center',  gap: '8px',
          zIndex: 1000, borderRadius: '30px',
          transition: 'all 0.3s',  backdropFilter: 'blur(10px)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(244, 67, 54, 0.3)'; e.currentTarget.style.borderColor = 'rgba(244, 67, 54, 0.6)';   e.currentTarget.style.transform = 'translateY(-2px)';
        }}
        onMouseLeave={(e) => {
 e.currentTarget.style.backgroundColor = 'rgba(244, 67, 54, 0.2)';  e.currentTarget.style.borderColor = 'rgba(244, 67, 54, 0.4)';   e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        Logout →
      </button>
{/* 
      Scroll Up Button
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
      </button> */}

      <div style={{
        textAlign: 'center',
        marginBottom: '20px', 
        maxWidth: '800px',
        marginTop: '60px', 
        width: '100%'
      }}>
        <h1 style={{
          color: 'white',
          fontSize: '36px',
          fontWeight: 'bold',
          marginBottom: '10px', 
          textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
        }}>
          Child Care Pediatric Clinic
        </h1>
        <p style={{
          color: 'white',
          fontSize: '24px',
          fontWeight: '600',
          marginBottom: '15px', 
          textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
        }}>
          Our Expert Pediatricians
        </p>
        
   <div style={{
   backgroundColor: 'rgba(62, 144, 231, 0.8)',
   padding: '15px 20px', borderRadius: '18px',
   boxShadow: '0 10px 30px rgba(62, 144, 231, 0.2)',  marginBottom: '15px', 
    width: '100%',  maxWidth: '600px',
   margin: '0 auto 20px auto',  border: '3px solid rgba(255, 255, 255, 0.3)',  backdropFilter: 'blur(10px)'
        }}>
          <div style={{
            display: 'flex',  alignItems: 'center',   gap: '10px',  width: '100%'
          }}>
            <div style={{   color: 'white',
              fontSize: '24px',  display: 'flex',
              alignItems: 'center'
            }}>
              
            </div>
            <input
              type="text"
    placeholder="Search pediatricians by name, specialization, or title..."
     value={searchTerm}
    onChange={handleSearchChange}
      style={{
        flex: 1,
       padding: '12px 15px',
      border: '2px solid rgba(255, 255, 255, 0.3)',
       borderRadius: '10px',
         fontSize: '16px',
         outline: 'none',
        transition: 'all 0.3s',
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
         color: '#3e90e7'
              }}
        onFocus={(e) => {
       e.currentTarget.style.borderColor = 'white';   e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255, 255, 255, 0.2)';
              }}
       onBlur={(e) => {   e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';  e.currentTarget.style.boxShadow = 'none';
              }}
            />
            {searchTerm && (
              <button
                onClick={handleSearchClear}
                style={{   backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  border: '2px solid rgba(255, 255, 255, 0.3)',  color: 'white',
                  fontSize: '20px', cursor: 'pointer',
                  padding: '5px 10px', borderRadius: '50%',
                  transition: 'all 0.3s', width: '36px',
                  height: '36px', display: 'flex',
                  alignItems: 'center',justifyContent: 'center'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.3)';  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.5)'; e.currentTarget.style.transform = 'scale(1.1)';
                }}
   onMouseLeave={(e) => {
  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'; e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
 e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                ×
              </button>
            )}
          </div>
          
          {searchTerm && ( <div style={{
              marginTop: '10px', color: 'rgba(255, 255, 255, 0.9)',
              fontSize: '14px', textAlign: 'left',
              paddingLeft: '10px'
            }}> Found {filteredPediatricians.length} pediatrician{filteredPediatricians.length !== 1 ? 's' : ''}
              {filteredPediatricians.length === 0 && ' matching your search'}
            </div>
          )}
        </div>
      </div>

     
      <div 
        ref={cardsContainerRef}
        style={{
          display: 'grid',  gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',  gap: '30px',
          width: '100%', maxWidth: '1400px', marginTop: '10px',  marginBottom: '40px', maxHeight: 'calc(100vh - 250px)', 
          overflowY: 'auto',  padding: '20px', borderRadius: '15px',
          scrollbarWidth: 'thin'
        }}
      >
        {filteredPediatricians.map((doctor) => (
          <div 
            key={doctor.id}
            style={{
 backgroundColor: '#3e90e7',  borderRadius: '20px',
    overflow: 'hidden', boxShadow: '0 15px 40px rgba(62, 144, 231, 0.3)',
      transition: 'all 0.3s',  position: 'relative',
       border: '3px solid rgba(255, 255, 255, 0.3)',  cursor: 'pointer',
              display: 'flex',   flexDirection: 'column',
              height: '400px'
            }}
       onMouseEnter={(e) => {  e.currentTarget.style.transform = 'translateY(-10px)';   e.currentTarget.style.boxShadow = '0 25px 60px rgba(62, 144, 231, 0.4)';
            }}
            onMouseLeave={(e) => {  e.currentTarget.style.transform = 'translateY(0)';  e.currentTarget.style.boxShadow = '0 15px 40px rgba(62, 144, 231, 0.3)';
            }}
            onClick={() => handleViewDetails(doctor)}
          >
            <div style={{
              height: '180px',  backgroundImage: `linear-gradient(rgba(62, 144, 231, 0.7), rgba(62, 144, 231, 0.9)), url(${cardBackground})`,  backgroundSize: 'cover',
              backgroundPosition: 'center',  position: 'relative'
            }}>
              <div style={{
                position: 'absolute',   bottom: '-40px',
                left: '50%',  transform: 'translateX(-50%)',
                width: '100px', height: '100px', borderRadius: '50%',
                overflow: 'hidden',  border: '4px solid white',
                boxShadow: '0 5px 20px rgba(0, 0, 0, 0.3)'
              }}>
                <img 
                  src={doctor.image} 
                  alt={doctor.name}
                  style={{
                    width: '100%',  height: '100%',  objectFit: 'cover'
                  }}
                />
              </div>
            </div>

            <div style={{ 
              padding: '60px 25px 25px 25px',  textAlign: 'center',  flex: 1,
display: 'flex', flexDirection: 'column',  justifyContent: 'space-between'
            }}>
              <div>
                <h3 style={{
                  color: 'white',  fontSize: '22px',  fontWeight: 'bold',  marginBottom: '8px',  lineHeight: '1.2'
                }}>
                  {doctor.name}
                </h3>
                <p style={{
                  color: 'rgba(255, 255, 255, 0.9)',  fontSize: '16px',
                  fontWeight: '600',
                  marginBottom: '15px'
                }}>
                  {doctor.title}
                </p>

                <div style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  color: 'white',  padding: '8px 15px',
                  borderRadius: '20px',  display: 'inline-block',
                  marginBottom: '20px',  fontSize: '14px',
                  fontWeight: '600', border: '1px solid rgba(255, 255, 255, 0.3)'
                }}>
                  {doctor.specialization}
                </div>

                <div style={{
                  display: 'flex',  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px', marginBottom: '20px',  color: 'rgba(255, 255, 255, 0.9)',
                  fontSize: '14px'
                }}>
                  <span style={{ 
                    fontSize: '18px',
                    color: 'white'
                  }}></span>
                  <span>{doctor.experience} experience</span>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation(); 
                  handleViewDetails(doctor);
                }}
                style={{
       width: '100%',  padding: '14px',  backgroundColor: 'rgba(255, 255, 255, 0.95)',  color: '#3e90e7',
            border: '2px solid rgba(255, 255, 255, 0.3)',
            borderRadius: '10px',  fontSize: '16px',
             fontWeight: 'bold',  cursor: 'pointer',
               transition: 'all 0.3s', display: 'flex',
           alignItems: 'center',
          justifyContent: 'center',
         gap: '10px',
         marginTop: 'auto'
                }}
      onMouseEnter={(e) => {
       e.currentTarget.style.backgroundColor = 'white';
   e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(255, 255, 255, 0.4)';
                }}
         onMouseLeave={(e) => {
    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';  e.currentTarget.style.transform = 'translateY(0)';  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <span style={{ fontSize: '18px' }}></span>
                View Details & Book Appointment
              </button>
            </div>

            <div style={{
              position: 'absolute',  top: '15px',  right: '15px', backgroundColor: 'rgba(255, 255, 255, 0.2)',
              color: 'white',
              padding: '8px 15px',  borderRadius: '15px', fontSize: '14px',
              fontWeight: 'bold',  boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
              border: '1px solid rgba(255, 255, 255, 0.3)'
            }}>
              {doctor.experience}
            </div>
          </div>
        ))}
      </div>

      {filteredPediatricians.length === 0 && searchTerm && (
        <div style={{
 backgroundColor: '#3e90e7',  padding: '40px',
   borderRadius: '20px', textAlign: 'center',
     maxWidth: '600px',   width: '100%',
    marginBottom: '30px',  marginTop: '20px', 
     boxShadow: '0 10px 30px rgba(62, 144, 231, 0.3)',  border: '3px solid rgba(255, 255, 255, 0.3)',
     position: 'relative',  overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: 0, left: 0,
            width: '5px',  height: '100%',
            background: 'linear-gradient(180deg, #2d7bd6, #4a9cf5)'
          }} />
         
         
         
         
         
          <div style={{   fontSize: '60px',
            marginBottom: '20px',  color: 'rgba(255, 255, 255, 0.3)'
          }}>
            
          </div>
          <h3 style={{
            color: 'white',  fontSize: '24px',
            marginBottom: '10px',  fontWeight: 'bold'
          }}>
            No pediatricians found
          </h3>
          <p style={{
            color: 'rgba(255, 255, 255, 0.9)',
            fontSize: '16px',
            marginBottom: '20px'
          }}>
            No pediatricians match your search for "{searchTerm}"
          </p>
          <button
            onClick={handleSearchClear}
            style={{
              padding: '12px 30px',  backgroundColor: 'rgba(255, 255, 255, 0.95)',
              color: '#3e90e7', border: '2px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '10px', fontSize: '16px',
              fontWeight: 'bold', cursor: 'pointer',
              transition: 'all 0.3s'
            }}
   onMouseEnter={(e) => {  e.currentTarget.style.backgroundColor = 'white';
      e.currentTarget.style.transform = 'translateY(-2px)';  e.currentTarget.style.boxShadow = '0 8px 25px rgba(255, 255, 255, 0.4)';
            }}
           
           
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.95)'; e.currentTarget.style.transform = 'translateY(0)';  e.currentTarget.style.boxShadow = 'none';
            }}
          >
            Clear Search & Show All
          </button>
        </div>
      )}

     

      <style>
        {`
          
          div[style*="overflow-y: auto"]::-webkit-scrollbar {
            width: 8px;
          }
          
          div[style*="overflow-y: auto"]::-webkit-scrollbar-track {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 10px;
          }
          
          div[style*="overflow-y: auto"]::-webkit-scrollbar-thumb {
            background: #3e90e7;
            border-radius: 10px;
          }
          
          div[style*="overflow-y: auto"]::-webkit-scrollbar-thumb:hover {
            background: #2d7bd6;
          }
        `}
      </style>
    </div>
  );
}

export default PediatricianPage;