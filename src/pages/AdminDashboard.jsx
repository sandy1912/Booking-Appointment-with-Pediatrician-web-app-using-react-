// eslint-disable-next-line no-unused-vars
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import backgroundImage from '../assets/ped7.jpg';
import drMalakImage from '../assets/doctor1.jpg';
import drRababImage from '../assets/dr2.jpg';
import drRehamImage from '../assets/dr 3.jpg';

function AdminDashboard() {
  const navigate = useNavigate();
  const scrollRef = useRef(null);
  
  const [activeTab, setActiveTab] = useState('pediatricians');
  const [pediatricians, setPediatricians] = useState([
    {
      id: 1,
      name: 'Dr. Malak Aziz',
      title: 'Senior Pediatrician',
      specialization: 'Neonatology & Child Development',
      experience: '15 years',
      education: 'MD, Pediatrics - Cairo University',
      availability: 'Mon, Wed, Fri: 9 AM - 5 PM',
      rating: 4.9,
      patients: 2500,
      image: drMalakImage,
      description: 'Specialized in newborn care and child development disorders. Expert in vaccination schedules and growth monitoring.'
    },
    {
      id: 2,
      name: 'Dr. Rabab Gamal',
      title: 'Pediatric Cardiologist',
      specialization: 'Pediatric Heart Specialist',
      experience: '12 years',
      education: 'MD, Cardiology - Ain Shams University',
      availability: 'Tue, Thu, Sat: 10 AM - 6 PM',
      rating: 4.8,
      patients: 1800,
      image: drRababImage,
      description: 'Expert in congenital heart diseases and pediatric echocardiography. Provides comprehensive cardiac care for children.'
    },
    {
      id: 3,
      name: 'Dr. Reham El Bana',
      title: 'Pediatric Neurologist',
      specialization: 'Child Neurology & Development',
      experience: '10 years',
      education: 'MD, Neurology - Alexandria University',
      availability: 'Mon-Fri: 8 AM - 4 PM',
      rating: 4.7,
      patients: 1500,
      image: drRehamImage,
      description: 'Specialized in neurological disorders in children including epilepsy, autism, and developmental delays.'
    }
  ]);

  const [adminData, setAdminData] = useState({
    name: 'Admin User',
    email: 'admin@childcareclinic.com',
    phone: '+1 (234) 567-8900',
    role: 'Administrator',
    joinDate: '2024-01-15',
    lastLogin: '2024-03-20 14:30:00'
  });

  const [isEditingAdmin, setIsEditingAdmin] = useState(false);
  const [isAddingDoctor, setIsAddingDoctor] = useState(false);
  const [editingDoctorId, setEditingDoctorId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [newDoctor, setNewDoctor] = useState({
    name: '',
    title: '',
    specialization: '',
    experience: '',
    education: '',
    availability: '',
    rating: '',
    patients: '',
    description: '',
    image: ''
  });

  const [editedAdmin, setEditedAdmin] = useState({ ...adminData });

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

  const handleEditDoctor = (doctor) => {
    setEditingDoctorId(doctor.id);
    setNewDoctor({
      name: doctor.name,
      title: doctor.title,
      specialization: doctor.specialization,
      experience: doctor.experience,
      education: doctor.education,
      availability: doctor.availability,
      rating: doctor.rating,
      patients: doctor.patients,
      description: doctor.description,
      image: doctor.image || ''
    });
  };

  const handleDeleteDoctor = (id) => {
    if (window.confirm('Are you sure you want to delete this pediatrician?')) {
      setPediatricians(pediatricians.filter(doctor => doctor.id !== id));
    }
  };

  const handleSaveDoctor = () => {
    if (editingDoctorId) {
     
      setPediatricians(pediatricians.map(doctor => 
        doctor.id === editingDoctorId 
          ? { ...newDoctor, id: editingDoctorId, image: newDoctor.image || drMalakImage }
          : doctor
      ));
      setEditingDoctorId(null);
    } else {
      
      const newDoctorWithId = {
        ...newDoctor,
        id: Date.now(),
        image: newDoctor.image || drMalakImage,
        rating: parseFloat(newDoctor.rating) || 4.5,
        patients: parseInt(newDoctor.patients) || 1000
      };
      setPediatricians([...pediatricians, newDoctorWithId]);
      setIsAddingDoctor(false);
    }
    
    
    setNewDoctor({
      name: '',
      title: '',
      specialization: '',
      experience: '',
      education: '',
      availability: '',
      rating: '',
      patients: '',
      description: '',
      image: ''
    });
  };

  const handleCancelEdit = () => {
    setEditingDoctorId(null);
    setIsAddingDoctor(false);
    setNewDoctor({
      name: '',
      title: '',
      specialization: '',
      experience: '',
      education: '',
      availability: '',
      rating: '',
      patients: '',
      description: '',
      image: ''
    });
  };

  const handleSaveAdmin = () => {
    setAdminData(editedAdmin);
    setIsEditingAdmin(false);
  };

  const handleCancelAdminEdit = () => {
    setEditedAdmin({ ...adminData });
    setIsEditingAdmin(false);
  };

  const filteredPediatricians = pediatricians.filter(doctor =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
          onClick={() => navigate(-1)}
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
          Admin Dashboard
        </h2>

        <div style={{ display: 'flex', gap: '15px' }}>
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
          maxWidth: '1200px',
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
          gap: '10px',
          marginBottom: '30px',
          borderBottom: '2px solid rgba(62, 144, 231, 0.2)',
          paddingBottom: '10px'
        }}>
          <button
            onClick={() => setActiveTab('pediatricians')}
            style={{
              padding: '12px 24px',
              background: activeTab === 'pediatricians' ? '#3e90e7' : 'rgba(62, 144, 231, 0.1)',
              color: activeTab === 'pediatricians' ? 'white' : '#3e90e7',
              border: `2px solid ${activeTab === 'pediatricians' ? '#3e90e7' : 'rgba(62, 144, 231, 0.3)'}`,
              borderRadius: '12px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
            onMouseEnter={(e) => {
              if (activeTab !== 'pediatricians') {
                e.currentTarget.style.background = 'rgba(62, 144, 231, 0.2)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== 'pediatricians') {
                e.currentTarget.style.background = 'rgba(62, 144, 231, 0.1)';
                e.currentTarget.style.transform = 'translateY(0)';
              }
            }}
          >
             Pediatricians Management
          </button>
          
          <button
            onClick={() => setActiveTab('admin')}
            style={{
              padding: '12px 24px',
              background: activeTab === 'admin' ? '#3e90e7' : 'rgba(62, 144, 231, 0.1)',
              color: activeTab === 'admin' ? 'white' : '#3e90e7',
              border: `2px solid ${activeTab === 'admin' ? '#3e90e7' : 'rgba(62, 144, 231, 0.3)'}`,
              borderRadius: '12px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
            onMouseEnter={(e) => {
              if (activeTab !== 'admin') {
                e.currentTarget.style.background = 'rgba(62, 144, 231, 0.2)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== 'admin') {
                e.currentTarget.style.background = 'rgba(62, 144, 231, 0.1)';
                e.currentTarget.style.transform = 'translateY(0)';
              }
            }}
          >
             Admin Profile
          </button>
        </div>

       
        {activeTab === 'pediatricians' && (
          <div>
           
            <div style={{
              background: '#3e90e7',
              borderRadius: '18px',
              padding: '25px',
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
                marginBottom: '20px'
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
                  }}></span>
                  Search Pediatricians
                </h3>
                
                <button
                  onClick={() => setIsAddingDoctor(true)}
                  style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    color: '#3e90e7',
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                    padding: '12px 24px',
                    borderRadius: '12px',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'white';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(255, 255, 255, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.95)';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <span style={{ fontSize: '20px', fontWeight: 'bold' }}>+</span> Add New Pediatrician
                </button>
              </div>
              
              <input
                type="text"
                placeholder="Search by name, specialization, or title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '12px',
                  fontSize: '16px',
                  outline: 'none',
                  background: 'rgba(255, 255, 255, 0.95)',
                  color: '#3e90e7'
                }}
              />
            </div>

            
            {(isAddingDoctor || editingDoctorId) && (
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
                  }}>{editingDoctorId ? '✏️' : '➕'}</span>
                  {editingDoctorId ? 'Edit Pediatrician' : 'Add New Pediatrician'}
                </h3>
                
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '20px',
                  marginBottom: '25px'
                }}>
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: 'white',
                      fontWeight: '600',
                      fontSize: '14px'
                    }}>
                      Name *
                    </label>
                    <input
                      type="text"
                      value={newDoctor.name}
                      onChange={(e) => setNewDoctor({...newDoctor, name: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        border: '2px solid rgba(255, 255, 255, 0.3)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        outline: 'none',
                        background: 'rgba(255, 255, 255, 0.95)',
                        color: '#3e90e7'
                      }}
                    />
                  </div>
                  
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: 'white',
                      fontWeight: '600',
                      fontSize: '14px'
                    }}>
                      Title *
                    </label>
                    <input
                      type="text"
                      value={newDoctor.title}
                      onChange={(e) => setNewDoctor({...newDoctor, title: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        border: '2px solid rgba(255, 255, 255, 0.3)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        outline: 'none',
                        background: 'rgba(255, 255, 255, 0.95)',
                        color: '#3e90e7'
                      }}
                    />
                  </div>
                  
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: 'white',
                      fontWeight: '600',
                      fontSize: '14px'
                    }}>
                      Specialization *
                    </label>
                    <input
                      type="text"
                      value={newDoctor.specialization}
                      onChange={(e) => setNewDoctor({...newDoctor, specialization: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        border: '2px solid rgba(255, 255, 255, 0.3)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        outline: 'none',
                        background: 'rgba(255, 255, 255, 0.95)',
                        color: '#3e90e7'
                      }}
                    />
                  </div>
                  
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: 'white',
                      fontWeight: '600',
                      fontSize: '14px'
                    }}>
                      Experience *
                    </label>
                    <input
                      type="text"
                      value={newDoctor.experience}
                      onChange={(e) => setNewDoctor({...newDoctor, experience: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        border: '2px solid rgba(255, 255, 255, 0.3)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        outline: 'none',
                        background: 'rgba(255, 255, 255, 0.95)',
                        color: '#3e90e7'
                      }}
                    />
                  </div>
                  
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: 'white',
                      fontWeight: '600',
                      fontSize: '14px'
                    }}>
                      Education *
                    </label>
                    <input
                      type="text"
                      value={newDoctor.education}
                      onChange={(e) => setNewDoctor({...newDoctor, education: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        border: '2px solid rgba(255, 255, 255, 0.3)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        outline: 'none',
                        background: 'rgba(255, 255, 255, 0.95)',
                        color: '#3e90e7'
                      }}
                    />
                  </div>
                  
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: 'white',
                      fontWeight: '600',
                      fontSize: '14px'
                    }}>
                      Availability *
                    </label>
                    <input
                      type="text"
                      value={newDoctor.availability}
                      onChange={(e) => setNewDoctor({...newDoctor, availability: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        border: '2px solid rgba(255, 255, 255, 0.3)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        outline: 'none',
                        background: 'rgba(255, 255, 255, 0.95)',
                        color: '#3e90e7'
                      }}
                    />
                  </div>
                  
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: 'white',
                      fontWeight: '600',
                      fontSize: '14px'
                    }}>
                      Rating
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="5"
                      value={newDoctor.rating}
                      onChange={(e) => setNewDoctor({...newDoctor, rating: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        border: '2px solid rgba(255, 255, 255, 0.3)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        outline: 'none',
                        background: 'rgba(255, 255, 255, 0.95)',
                        color: '#3e90e7'
                      }}
                    />
                  </div>
                  
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: 'white',
                      fontWeight: '600',
                      fontSize: '14px'
                    }}>
                      Patients Treated
                    </label>
                    <input
                      type="number"
                      value={newDoctor.patients}
                      onChange={(e) => setNewDoctor({...newDoctor, patients: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        border: '2px solid rgba(255, 255, 255, 0.3)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        outline: 'none',
                        background: 'rgba(255, 255, 255, 0.95)',
                        color: '#3e90e7'
                      }}
                    />
                  </div>
                  
                  <div style={{ gridColumn: '1 / -1' }}>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: 'white',
                      fontWeight: '600',
                      fontSize: '14px'
                    }}>
                      Description *
                    </label>
                    <textarea
                      value={newDoctor.description}
                      onChange={(e) => setNewDoctor({...newDoctor, description: e.target.value})}
                      rows="4"
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        border: '2px solid rgba(255, 255, 255, 0.3)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        outline: 'none',
                        background: 'rgba(255, 255, 255, 0.95)',
                        color: '#3e90e7',
                        resize: 'vertical'
                      }}
                    />
                  </div>
                  
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: 'white',
                      fontWeight: '600',
                      fontSize: '14px'
                    }}>
                      Image URL (Optional)
                    </label>
                    <input
                      type="text"
                      value={newDoctor.image}
                      onChange={(e) => setNewDoctor({...newDoctor, image: e.target.value})}
                      placeholder="Leave empty for default image"
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        border: '2px solid rgba(255, 255, 255, 0.3)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        outline: 'none',
                        background: 'rgba(255, 255, 255, 0.95)',
                        color: '#3e90e7'
                      }}
                    />
                  </div>
                </div>
                
                <div style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  gap: '15px'
                }}>
                  <button
                    onClick={handleCancelEdit}
                    style={{
                      padding: '12px 24px',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: 'white',
                      border: '2px solid rgba(255, 255, 255, 0.3)',
                      borderRadius: '10px',
                      fontSize: '15px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    Cancel
                  </button>
                  
                  <button
                    onClick={handleSaveDoctor}
                    disabled={!newDoctor.name || !newDoctor.title || !newDoctor.specialization || !newDoctor.description}
                    style={{
                      padding: '12px 24px',
                      background: 'rgba(255, 255, 255, 0.95)',
                      color: '#3e90e7',
                      border: '2px solid rgba(255, 255, 255, 0.3)',
                      borderRadius: '10px',
                      fontSize: '15px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      opacity: (!newDoctor.name || !newDoctor.title || !newDoctor.specialization || !newDoctor.description) ? 0.6 : 1
                    }}
                    onMouseEnter={(e) => {
                      if (newDoctor.name && newDoctor.title && newDoctor.specialization && newDoctor.description) {
                        e.currentTarget.style.background = 'white';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 8px 25px rgba(255, 255, 255, 0.4)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (newDoctor.name && newDoctor.title && newDoctor.specialization && newDoctor.description) {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.95)';
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                      }
                    }}
                  >
                    {editingDoctorId ? 'Update' : 'Add'} Pediatrician
                  </button>
                </div>
              </div>
            )}

           
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
              gap: '25px'
            }}>
              {filteredPediatricians.map((doctor) => (
                <div 
                  key={doctor.id}
                  style={{
                    background: '#3e90e7',
                    borderRadius: '18px',
                    padding: '25px',
                    border: '3px solid rgba(255, 255, 255, 0.3)',
                    boxShadow: '0 10px 30px rgba(62, 144, 231, 0.2)',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 15px 40px rgba(62, 144, 231, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(62, 144, 231, 0.2)';
                  }}
                >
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
                    alignItems: 'center',
                    gap: '15px',
                    marginBottom: '20px'
                  }}>
                    <div style={{
                      width: '70px',
                      height: '70px',
                      borderRadius: '50%',
                      overflow: 'hidden',
                      border: '3px solid white',
                      boxShadow: '0 4px 10px rgba(255, 255, 255, 0.3)'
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
                        margin: '0 0 5px 0',
                        fontSize: '18px',
                        fontWeight: '700'
                      }}>
                        {doctor.name}
                      </h4>
                      <p style={{
                        color: 'rgba(255, 255, 255, 0.9)',
                        margin: '0 0 5px 0',
                        fontSize: '14px',
                        fontWeight: '600'
                      }}>
                        {doctor.title}
                      </p>
                      <div style={{
                        display: 'inline-block',
                        background: 'rgba(255, 255, 255, 0.2)',
                        color: 'white',
                        padding: '5px 12px',
                        borderRadius: '15px',
                        fontSize: '12px',
                        fontWeight: '600',
                        border: '1px solid rgba(255, 255, 255, 0.3)'
                      }}>
                        {doctor.specialization}
                      </div>
                    </div>
                  </div>
                  
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '15px',
                    marginBottom: '20px'
                  }}>
                    <div>
                      <div style={{
                        color: 'rgba(255, 255, 255, 0.8)',
                        fontSize: '12px',
                        marginBottom: '5px'
                      }}>
                        Experience
                      </div>
                      <div style={{
                        color: 'white',
                        fontSize: '14px',
                        fontWeight: '600'
                      }}>
                        {doctor.experience}
                      </div>
                    </div>
                    
                    <div>
                      <div style={{
                        color: 'rgba(255, 255, 255, 0.8)',
                        fontSize: '12px',
                        marginBottom: '5px'
                      }}>
                        Rating
                      </div>
                      <div style={{
                        color: 'white',
                        fontSize: '14px',
                        fontWeight: '600'
                      }}>
                        {doctor.rating}/5
                      </div>
                    </div>
                    
                    <div>
                      <div style={{
                        color: 'rgba(255, 255, 255, 0.8)',
                        fontSize: '12px',
                        marginBottom: '5px'
                      }}>
                        Patients
                      </div>
                      <div style={{
                        color: 'white',
                        fontSize: '14px',
                        fontWeight: '600'
                      }}>
                        {doctor.patients.toLocaleString()}
                      </div>
                    </div>
                    
                    <div>
                      <div style={{
                        color: 'rgba(255, 255, 255, 0.8)',
                        fontSize: '12px',
                        marginBottom: '5px'
                      }}>
                        Availability
                      </div>
                      <div style={{
                        color: 'white',
                        fontSize: '12px',
                        fontWeight: '600'
                      }}>
                        {doctor.availability}
                      </div>
                    </div>
                  </div>
                  
                  <p style={{
                    color: 'rgba(255, 255, 255, 0.9)',
                    fontSize: '13px',
                    lineHeight: '1.5',
                    marginBottom: '20px',
                    maxHeight: '60px',
                    overflow: 'hidden'
                  }}>
                    {doctor.description}
                  </p>
                  
                  <div style={{
                    display: 'flex',
                    gap: '10px'
                  }}>
                    <button
                      onClick={() => handleEditDoctor(doctor)}
                      style={{
                        flex: 1,
                        padding: '10px 15px',
                        background: 'rgba(255, 255, 255, 0.95)',
                        color: '#3e90e7',
                        border: '2px solid rgba(255, 255, 255, 0.3)',
                        borderRadius: '8px',
                        fontSize: '14px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'white';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.95)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                       Edit
                    </button>
                    
                    <button
                      onClick={() => handleDeleteDoctor(doctor.id)}
                      style={{
                        flex: 1,
                        padding: '10px 15px',
                        background: 'rgba(244, 67, 54, 0.2)',
                        color: '#ffcdd2',
                        border: '2px solid rgba(244, 67, 54, 0.4)',
                        borderRadius: '8px',
                        fontSize: '14px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(244, 67, 54, 0.3)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(244, 67, 54, 0.2)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                       Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

       
        {activeTab === 'admin' && (
          <div>
            <div style={{
              background: '#3e90e7',
              borderRadius: '18px',
              padding: '30px',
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
                marginBottom: '30px'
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
                  }}>👤</span>
                  Admin Profile
                </h3>
                
                {!isEditingAdmin ? (
                  <button
                    onClick={() => setIsEditingAdmin(true)}
                    style={{
                      background: 'rgba(255, 255, 255, 0.95)',
                      color: '#3e90e7',
                      border: '2px solid rgba(255, 255, 255, 0.3)',
                      padding: '12px 24px',
                      borderRadius: '12px',
                      fontSize: '16px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'white';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 8px 25px rgba(255, 255, 255, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.95)';
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    ✏️ Edit Profile
                  </button>
                ) : (
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                      onClick={handleCancelAdminEdit}
                      style={{
                        padding: '12px 24px',
                        background: 'rgba(255, 255, 255, 0.1)',
                        color: 'white',
                        border: '2px solid rgba(255, 255, 255, 0.3)',
                        borderRadius: '12px',
                        fontSize: '16px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      Cancel
                    </button>
                    
                    <button
                      onClick={handleSaveAdmin}
                      style={{
                        padding: '12px 24px',
                        background: 'rgba(255, 255, 255, 0.95)',
                        color: '#3e90e7',
                        border: '2px solid rgba(255, 255, 255, 0.3)',
                        borderRadius: '12px',
                        fontSize: '16px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'white';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 8px 25px rgba(255, 255, 255, 0.4)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.95)';
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      Save Changes
                    </button>
                  </div>
                )}
              </div>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '25px'
              }}>
                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '8px',
                    color: 'white',
                    fontWeight: '600',
                    fontSize: '14px'
                  }}>
                    Name
                  </label>
                  {isEditingAdmin ? (
                    <input
                      type="text"
                      value={editedAdmin.name}
                      onChange={(e) => setEditedAdmin({...editedAdmin, name: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        border: '2px solid rgba(255, 255, 255, 0.3)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        outline: 'none',
                        background: 'rgba(255, 255, 255, 0.95)',
                        color: '#3e90e7'
                      }}
                    />
                  ) : (
                    <div style={{
                      width: '100%',
                      padding: '12px 14px',
                      border: '2px solid rgba(255, 255, 255, 0.3)',
                      borderRadius: '10px',
                      fontSize: '15px',
                      background: 'rgba(255, 255, 255, 0.95)',
                      color: '#3e90e7',
                      fontWeight: '500'
                    }}>
                      {adminData.name}
                    </div>
                  )}
                </div>
                
                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '8px',
                    color: 'white',
                    fontWeight: '600',
                    fontSize: '14px'
                  }}>
                    Email
                  </label>
                  {isEditingAdmin ? (
                    <input
                      type="email"
                      value={editedAdmin.email}
                      onChange={(e) => setEditedAdmin({...editedAdmin, email: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        border: '2px solid rgba(255, 255, 255, 0.3)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        outline: 'none',
                        background: 'rgba(255, 255, 255, 0.95)',
                        color: '#3e90e7'
                      }}
                    />
                  ) : (
                    <div style={{
                      width: '100%',
                      padding: '12px 14px',
                      border: '2px solid rgba(255, 255, 255, 0.3)',
                      borderRadius: '10px',
                      fontSize: '15px',
                      background: 'rgba(255, 255, 255, 0.95)',
                      color: '#3e90e7',
                      fontWeight: '500'
                    }}>
                      {adminData.email}
                    </div>
                  )}
                </div>
                
                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '8px',
                    color: 'white',
                    fontWeight: '600',
                    fontSize: '14px'
                  }}>
                    Phone
                  </label>
                  {isEditingAdmin ? (
                    <input
                      type="tel"
                      value={editedAdmin.phone}
                      onChange={(e) => setEditedAdmin({...editedAdmin, phone: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        border: '2px solid rgba(255, 255, 255, 0.3)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        outline: 'none',
                        background: 'rgba(255, 255, 255, 0.95)',
                        color: '#3e90e7'
                      }}
                    />
                  ) : (
                    <div style={{
                      width: '100%',
                      padding: '12px 14px',
                      border: '2px solid rgba(255, 255, 255, 0.3)',
                      borderRadius: '10px',
                      fontSize: '15px',
                      background: 'rgba(255, 255, 255, 0.95)',
                      color: '#3e90e7',
                      fontWeight: '500'
                    }}>
                      {adminData.phone}
                    </div>
                  )}
                </div>
                
                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '8px',
                    color: 'white',
                    fontWeight: '600',
                    fontSize: '14px'
                  }}>
                    Role
                  </label>
                  <div style={{
                    width: '100%',
                    padding: '12px 14px',
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                    borderRadius: '10px',
                    fontSize: '15px',
                    background: 'rgba(255, 255, 255, 0.95)',
                    color: '#3e90e7',
                    fontWeight: '500'
                  }}>
                    {adminData.role}
                  </div>
                </div>
                
                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '8px',
                    color: 'white',
                    fontWeight: '600',
                    fontSize: '14px'
                  }}>
                    Join Date
                  </label>
                  <div style={{
                    width: '100%',
                    padding: '12px 14px',
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                    borderRadius: '10px',
                    fontSize: '15px',
                    background: 'rgba(255, 255, 255, 0.95)',
                    color: '#3e90e7',
                    fontWeight: '500'
                  }}>
                    {adminData.joinDate}
                  </div>
                </div>
                
                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '8px',
                    color: 'white',
                    fontWeight: '600',
                    fontSize: '14px'
                  }}>
                    Last Login
                  </label>
                  <div style={{
                    width: '100%',
                    padding: '12px 14px',
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                    borderRadius: '10px',
                    fontSize: '15px',
                    background: 'rgba(255, 255, 255, 0.95)',
                    color: '#3e90e7',
                    fontWeight: '500'
                  }}>
                    {adminData.lastLogin}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Statistics Card */}
            <div style={{
              background: '#3e90e7',
              borderRadius: '18px',
              padding: '30px',
              marginTop: '30px',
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
                }}></span>
                Clinic Statistics
              </h3>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '20px'
              }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    fontSize: '32px',
                    color: 'white',
                    fontWeight: '700',
                    marginBottom: '10px'
                  }}>
                    {pediatricians.length}
                  </div>
                  <div style={{
                    color: 'rgba(255, 255, 255, 0.9)',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}>
                    Pediatricians
                  </div>
                </div>
                
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    fontSize: '32px',
                    color: 'white',
                    fontWeight: '700',
                    marginBottom: '10px'
                  }}>
                    {pediatricians.reduce((total, doctor) => total + doctor.patients, 0).toLocaleString()}
                  </div>
                  <div style={{
                    color: 'rgba(255, 255, 255, 0.9)',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}>
                    Total Patients
                  </div>
                </div>
                
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    fontSize: '32px',
                    color: 'white',
                    fontWeight: '700',
                    marginBottom: '10px'
                  }}>
                    {pediatricians.reduce((total, doctor) => total + parseFloat(doctor.rating), 0) / pediatricians.length || 0}
                  </div>
                  <div style={{
                    color: 'rgba(255, 255, 255, 0.9)',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}>
                    Average Rating
                  </div>
                </div>
                
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    fontSize: '32px',
                    color: 'white',
                    fontWeight: '700',
                    marginBottom: '10px'
                  }}>
                    100%
                  </div>
                  <div style={{
                    color: 'rgba(255, 255, 255, 0.9)',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}>
                    System Status
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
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

export default AdminDashboard;