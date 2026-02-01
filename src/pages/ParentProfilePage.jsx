import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import backgroundImage from '../assets/ped7.jpg'; 


function ParentProfilePage() {
  const navigate = useNavigate();
  const scrollRef = useRef(null);
  
  
  const [message, setMessage] = useState({ type: '', text: '' });
  const [isEditingParent, setIsEditingParent] = useState(false);
  const [isAddingChild, setIsAddingChild] = useState(false);
  const [editingChildId, setEditingChildId] = useState(null);
  const [editingMedicalHistoryId, setEditingMedicalHistoryId] = useState(null);
  const [activeTab, setActiveTab] = useState('parent');
  
  
  const [newChild, setNewChild] = useState({
    name: '',
    birthDate: '',
    gender: 'male',
    weight: '',
    height: '',
    bloodType: 'O+',
    nationalId: ''
  });

  const [newMedicalHistory, setNewMedicalHistory] = useState({
    condition: '',
    diagnosisDate: '',
    status: 'Active'
  });

  
  const colors = {
    primary: '#1a73e8', primaryLight: '#e8f0fe', primaryDark: '#0d47a1',
    secondary: '#4285f4', success: '#34a853', danger: '#ea4335',
    warning: '#fbbc04',  info: '#4285f4', light: '#f8f9fa',
    dark: '#202124', white: '#ffffff',
    gray: '#5f6368', lightGray: '#dadce0',
    border: '#e0e0e0',
    
   blue50: '#e8f0fe',  blue100: '#d2e3fc',
   blue200: '#bbd6fa', blue300: '#a5c8f8', blue400: '#8ebbf6',
    blue500: '#1a73e8',blue600: '#1665d1',
    blue700: '#1257ba', blue800: '#0e4aa3',  blue900: '#0a3c8c',
    
    
    navBlue: 'rgba(26, 115, 232, 0.95)',
    navBlueDark: 'rgba(13, 71, 161, 0.95)'
  };

  
  const [parentData, setParentData] = useState({
    id: 1,
    name: 'Sandy Mohamed', nationalId: '29506180101234',
    phone: '+201012345678', email: 'sandymohamed538@gmail.com',  address: 'Dawood Hosny Street, Shorouk City, Cairo',
    emergencyContact: '+201112223344',  bloodType: 'B+',
    occupation: 'Engineer',  maritalStatus: 'married'
  });


              const [children, setChildren] = useState([ {
                 id: 1, name: 'Selim', birthDate: '2018-05-15',
                    age: 5,gender: 'male',  weight: '50 kg',
                     height: '110 cm',
                     bloodType: 'O+', nationalId: '12345678901234',
      medicalHistory: [  { id: 1, condition: 'Asthma', diagnosisDate: '2020-03-10', status: 'Controlled' },  { id: 2, condition: 'Allergy to Penicillin', diagnosisDate: '2019-08-22', status: 'Active' }
      ],
      vaccinations: [  { id: 1, name: 'MMR', date: '2019-06-15', nextDue: '2025-06-15' },
        { id: 2, name: 'Hepatitis B', date: '2018-08-20', nextDue: '2024-08-20' }
      ],
      currentMedications: [{ id: 1, name: 'Ventolin Inhaler', dosage: 'As needed', frequency: 'When symptomatic' }
      ]
    },
    {
      id: 2,
      name: 'Celia', birthDate: '2020-11-03',
      age: 3, gender: 'female',
      weight: '30 kg', height: '90 cm',
      bloodType: 'A+',  nationalId: '12345678901235',
      medicalHistory: [  { id: 1, condition: 'Eczema', diagnosisDate: '2021-02-15', status: 'Active' }
      ],vaccinations: [
        { id: 1, name: 'Varicella', date: '2021-05-10', nextDue: '2027-05-10' }
      ],
      currentMedications: [  { id: 1, name: 'Hydrocortisone Cream', dosage: '1%', frequency: 'Twice daily' }
      ]
    }
  ]);

             const [appointments, setAppointments] = useState([
                    {
                    id: 'APT-275128',
                      doctorName: 'Dr. Malak Aziz',doctorSpecialization: 'Senior Pediatrician',
                      date: '2024-03-15',
                        time: '10:30',type: 'Follow-up',
                        status: 'Confirmed', reason: 'Regular checkup and vaccination'
                             },
    {
      id: 'APT-275129', doctorName: 'Dr. Rabab Gamal',  doctorSpecialization: 'Pediatric Cardiologist',
      date: '2024-02-28', time: '14:00', type: 'Consultation', status: 'Completed', reason: 'Heart murmur evaluation'
    },
                             {
                          id: 'APT-275130',
                            doctorName: 'Dr. Reham El Bana',
                             doctorSpecialization: 'Pediatric Neurologist',
                               date: '2024-04-10',
                                time: '11:00',
                                   type: 'Consultation',
                                    status: 'Scheduled',
                                reason: 'Developmental assessment'
                                      }
  ]);

  
  const showMessage = (type, text) => {setMessage({ type, text });
setTimeout(() => {
  setMessage({ type: '', text: '' });
    }, 5000);
  };

                         const scrollUp = () => {
                        if (scrollRef.current) {  scrollRef.current.scrollBy({ top: -300, behavior: 'smooth' });
                           }
                           };

  const scrollDown = () => { if (scrollRef.current) { scrollRef.current.scrollBy({ top: 300, behavior: 'smooth' });
    }
  };

                           const validateParentData = () => { if (!parentData.name.trim()) {  return 'Parent name is required';
                                 }
                       if (!parentData.nationalId.trim() || parentData.nationalId.length !== 14) {  return 'Valid Egyptian National ID (14 digits) is required';
                             }
                             if (!parentData.phone.trim()) {
                                     return 'Phone number is required';
                                            }
    if (!parentData.email.trim()) { return 'Email address is required';
    }  if (!parentData.address.trim()) {  return 'Address is required';
    }
    
                             const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                            if (!emailRegex.test(parentData.email)) {
                             return 'Please enter a valid email address';
                                   }
    
    const phoneRegex = /^\+20\d{10}$/;
    if (!phoneRegex.test(parentData.phone)) {
   return 'Please enter a valid Egyptian phone number (+20xxxxxxxxxx)';
    }  return null;
  };

                   const handleParentEdit = () => { setIsEditingParent(!isEditingParent);
                              };

  const handleParentChange = (field, value) => { setParentData({
      ...parentData,  [field]: value
    });
  };

                        const saveParentData = () => { const error = validateParentData();
                          if (error) {
                     showMessage('error', error);
                           return;
                                }

 setIsEditingParent(false); showMessage('success', 'Parent information updated successfully!');
  };

  
  
  const handleAddChild = () => { setIsAddingChild(true); setNewChild({
      name: '', birthDate: '', gender: 'male',
      weight: '', height: '',
      bloodType: 'O+', nationalId: ''
    });
  };

  const handleNewChildChange = (field, value) => {  setNewChild({
      ...newChild,
      [field]: value
    });
  };

                             const validateChildData = () => { if (!newChild.name.trim()) {
                             return "Child's name is required"; }
                              if (!newChild.birthDate) {
                            return "Birth date is required";
                                   }
    
    const birthDate = new Date(newChild.birthDate);const today = new Date(); if (birthDate > today) {
               return "Birth date cannot be in the future";
              }
    
                 const age = calculateAge(newChild.birthDate); if (age > 18) {
                  return "Child's age must be 18 or younger";
                        }
                 return null;
                  };

  const saveNewChild = () => { const error = validateChildData();
    if (error) {  showMessage('error', error); return;
    }

    const age = calculateAge(newChild.birthDate);
    const childToAdd = {
      // eslint-disable-next-line react-hooks/purity
      id: Date.now(), name: newChild.name, birthDate: newChild.birthDate, age: age,
      gender: newChild.gender, weight: newChild.weight ? `${newChild.weight} kg` : '',
      height: newChild.height ? `${newChild.height} cm` : '',  bloodType: newChild.bloodType,
      nationalId: newChild.nationalId,  medicalHistory: [],  vaccinations: [],
      currentMedications: []
    };

                 setChildren([...children, childToAdd]);
                   setIsAddingChild(false);
                        showMessage('success', 'Child added successfully!');
  };

  const handleEditChild = (childId) => {  setEditingChildId(childId);
    const child = children.find(c => c.id === childId); setNewChild({
      name: child.name,  birthDate: child.birthDate, gender: child.gender,
      weight: child.weight.replace(' kg', ''), height: child.height.replace(' cm', ''),
      bloodType: child.bloodType,  nationalId: child.nationalId
    });
  };

                       const saveChildEdit = () => {
                        const error = validateChildData();
                       if (error) {
                          showMessage('error', error);
                                   return;
                                       }

   
   
                          const updatedChildren = children.map(child => {
                           if (child.id === editingChildId) { const age = calculateAge(newChild.birthDate);
                           return {
          ...child,
          name: newChild.name, birthDate: newChild.birthDate,
          age: age, gender: newChild.gender, weight: newChild.weight ? `${newChild.weight} kg` : '',
          height: newChild.height ? `${newChild.height} cm` : '', bloodType: newChild.bloodType,
          nationalId: newChild.nationalId
        };
      }
      return child;
    });

    setChildren(updatedChildren); setEditingChildId(null);  showMessage('success', 'Child information updated successfully!');
  };

  const handleDeleteChild = (childId) => { const childName = children.find(c => c.id === childId)?.name || 'this child';
    
    if (window.confirm(`Are you sure you want to delete ${childName}'s profile? This action cannot be undone.`)) { const updatedChildren = children.filter(child => child.id !== childId);
      setChildren(updatedChildren); showMessage('success', 'Child profile deleted successfully!');
    }
  };

                      const handleAddMedicalHistory = (childId) => {  setEditingMedicalHistoryId(childId);
                        setNewMedicalHistory({  condition: '',
                        diagnosisDate: '',status: 'Active'
                              });
                                  };

  const handleMedicalHistoryChange = (field, value) => { setNewMedicalHistory({
      ...newMedicalHistory,  [field]: value });
  };

  const validateMedicalHistory = () => {  if (!newMedicalHistory.condition.trim()) {  return 'Medical condition is required';
    }
    
    if (!newMedicalHistory.diagnosisDate) { return 'Diagnosis date is required';
    }
    
    
    const diagnosisDate = new Date(newMedicalHistory.diagnosisDate);  const today = new Date();
    if (diagnosisDate > today) {  return 'Diagnosis date cannot be in the future';
    }
    
    return null;
  };

  const saveMedicalHistory = (childId) => {
    const error = validateMedicalHistory(); if (error) { showMessage('error', error);
      return;
    }

                                           const updatedChildren = children.map(child => { if (child.id === childId) {  const newHistory = {
                                            id: Date.now(), condition: newMedicalHistory.condition, diagnosisDate: newMedicalHistory.diagnosisDate,
                                            status: newMedicalHistory.status  };
                                              return {
          ...child,
          medicalHistory: [...child.medicalHistory, newHistory]
        };
      }
      return child;
    });

    setChildren(updatedChildren);  setEditingMedicalHistoryId(null);  showMessage('success', 'Medical history added successfully!');
  };

  const handleDeleteMedicalHistory = (childId, historyId) => {  const child = children.find(c => c.id === childId); const history = child?.medicalHistory.find(h => h.id === historyId);
    
    if (window.confirm(`Are you sure you want to delete the medical history record for "${history?.condition}"?`)) {  const updatedChildren = children.map(child => {
     if (child.id === childId) { return {
            ...child,
    medicalHistory: child.medicalHistory.filter(history => history.id !== historyId)
          };
   } return child;
      });  setChildren(updatedChildren); showMessage('success', 'Medical history deleted successfully!');
    }
  };

                     const calculateAge = (birthDate) => {  const today = new Date(); const birth = new Date(birthDate); let age = today.getFullYear() - birth.getFullYear();
                    const monthDiff = today.getMonth() - birth.getMonth(); if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
                     age--;
                          } return age;
                                };

  const formatDate = (dateString) => { const date = new Date(dateString); return date.toLocaleDateString('en-US', {
      year: 'numeric',   month: 'long',
      day: 'numeric'
    });
  };

  const viewAppointmentDetails = (appointmentId) => {  showMessage('info', `Viewing details for appointment ${appointmentId}`);
  };

  const cancelAppointment = (appointmentId) => {  const appointment = appointments.find(apt => apt.id === appointmentId);
     if (window.confirm(`Are you sure you want to cancel your appointment with ${appointment?.doctorName} on ${formatDate(appointment?.date)}?`)) {
     const updatedAppointments = appointments.map(apt => 
        apt.id === appointmentId ? { ...apt, status: 'Cancelled' } : apt
            );  setAppointments(updatedAppointments);showMessage('success', 'Appointment cancelled successfully!');
    }
  };

                   const governorates = [ 'Cairo', 'Alexandria', 'Giza', 'Qalyubia', 'Port Said', 'Suez', 'Luxor', 'Aswan', 'Ismailia', 'Faiyum', 'Gharbia', 'Menofia', 'Minya', 'Asyut',
                  'Beni Suef', 'Sohag', 'Qena', 'Red Sea', 'New Valley', 'Matrouh', 'North Sinai', 'South Sinai'];

  
  const Card = ({ children, style = {}, variant = 'default' }) => {
    const cardStyles = { default: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(232, 240, 254, 0.8))',
        border: `1px solid ${colors.blue200}`, boxShadow: '0 8px 32px rgba(26, 115, 232, 0.15)'
      },

      lightBlue: { backgroundColor: 'rgba(232, 240, 254, 0.9)',  border: `1px solid ${colors.blue300}`, boxShadow: '0 4px 16px rgba(26, 115, 232, 0.1)'
      },


      blue: { backgroundColor: 'rgba(232, 240, 254, 0.95)',
        border: `1px solid ${colors.blue400}`,  boxShadow: '0 8px 24px rgba(26, 115, 232, 0.2)'
      }
    };

    return (
      <div style={{
        borderRadius: '16px', padding: '24px', transition: 'all 0.3s ease',
        ...cardStyles[variant],
        ...style
      }}>
        {children}
      </div>
    );
  };

                   const InfoRow = ({ label, value, isEditing = false, children }) => ( <div style={{ marginBottom: '20px' }}>
                  <div style={{  color: colors.blue800,  fontSize: '14px',  fontWeight: '600', marginBottom: '8px',
                         display: 'flex', alignItems: 'center',  gap: '6px'
      }}>
        {label}
        {label.includes('*') && <span style={{ color: colors.danger }}>*</span>}
      </div>
      {isEditing ? children : (
        <div style={{  color: colors.dark,  fontSize: '16px', 
          fontWeight: '400',lineHeight: '1.5',
          padding: '8px 0', borderBottom: `1px solid ${colors.blue100}`
        }}>
          {value}
        </div>
      )}
    </div>
  );

  const StatusBadge = ({ status }) => {
    const statusColors = {
      Confirmed: { bg: '#e6f4ea', text: '#137333', border: '#13733320' }, Completed: { bg: colors.blue100, text: colors.blue700, border: colors.blue700 + '20' },
      Scheduled: { bg: '#fef7e0', text: '#b06000', border: '#b0600020' }, Cancelled: { bg: '#fce8e6', text: colors.danger, border: colors.danger + '20' },Active: { bg: '#fce8e6', text: colors.danger, border: colors.danger + '20' },
      Controlled: { bg: '#fef7e0', text: colors.warning, border: colors.warning + '20' },Resolved: { bg: '#e6f4ea', text: colors.success, border: colors.success + '20' }
    };

             const color = statusColors[status] || { bg: colors.blue100, text: colors.blue700, border: colors.blue700 + '20' };
                 return (
      <span style={{   backgroundColor: color.bg, color: color.text,  padding: '6px 14px',
        borderRadius: '20px', fontSize: '12px',  fontWeight: '600',  display: 'inline-flex', alignItems: 'center',
        gap: '6px', border: `1px solid ${color.border}`,  textTransform: 'uppercase',  letterSpacing: '0.5px'
      }}>
                  {status === 'Confirmed' && 'Done'} {status === 'Active' && '!!'} {status === 'Completed' && 'Done'} {status === 'Scheduled' && 'OK'}
                    {status === 'Cancelled' && 'X'} {status}
      </span>
    );
  };

    
  const Button = ({ children, onClick, variant = 'primary', style = {} }) => {
    const variants = {
      primary: { background: `linear-gradient(135deg, ${colors.blue500}, ${colors.blue700})`, color: colors.white, border: 'none'
      },
      secondary: {  background: 'transparent',
        color: colors.blue600, border: `2px solid ${colors.blue400}`, fontWeight: '600'
      },
      danger: {  background: colors.danger,  color: colors.white,  border: 'none'
      },
          
      outline: { background: 'transparent',
        color: colors.blue600, border: `1px solid ${colors.blue300}`,
        fontWeight: '500'
      },
      nav: { background: 'rgba(255, 255, 255, 0.15)',
        color: colors.white,  border: `1px solid rgba(255, 255, 255, 0.3)`,  backdropFilter: 'blur(10px)'
      }
    };

    const selectedVariant = variants[variant] || variants.primary;

    return (
      <button
        onClick={onClick}
        style={{
          ...selectedVariant,  padding: '12px 24px',
          borderRadius: '10px', fontSize: '14px',fontWeight: '600', cursor: 'pointer', display: 'inline-flex', alignItems: 'center',
          justifyContent: 'center',gap: '10px',
          transition: 'all 0.3s ease',position: 'relative',overflow: 'hidden',
          ...style
        }}
   onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(26, 115, 232, 0.3)';
        }}
  onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none';
        }}
      >
        {children}
      </button>
    );
  };

  const Input = ({ type = 'text', value, onChange, placeholder, style = {} }) => (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      style={{
        width: '100%', padding: '14px 16px',
        border: `2px solid ${colors.blue200}`,borderRadius: '10px',
        fontSize: '16px', color: colors.dark, backgroundColor: 'rgba(255, 255, 255, 0.9)',
        transition: 'all 0.3s ease', boxSizing: 'border-box',  fontFamily: 'inherit',
        ...style
      }}
    />
  );

  const Select = ({ value, onChange, options, style = {} }) => (
    <select
      value={value}
      onChange={onChange}
      style={{
        width: '100%', padding: '14px 16px',
        border: `2px solid ${colors.blue200}`,borderRadius: '10px',
        fontSize: '16px',color: colors.dark,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',cursor: 'pointer',
        boxSizing: 'border-box', fontFamily: 'inherit',
        appearance: 'none', backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%231a73e8' viewBox='0 0 16 16'%3E%3Cpath d='M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'no-repeat', backgroundPosition: 'right 16px center', backgroundSize: '12px',
        ...style
      }}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );

                   return (
                         <div style={{
                     minHeight: '100vh',
                      backgroundImage: `url(${backgroundImage})`, 
                       backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundAttachment: 'fixed',
                      backgroundRepeat: 'no-repeat',
                          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
                       lineHeight: '1.6'
                        }}>
      
      <div style={{
        background: `linear-gradient(135deg, ${colors.navBlue}, ${colors.navBlueDark})`,  padding: '16px 32px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',  display: 'flex',
        justifyContent: 'space-between', alignItems: 'center',
        position: 'sticky',  top: 0,
        zIndex: 1000, backdropFilter: 'blur(10px)', borderBottom: `1px solid rgba(255, 255, 255, 0.2)`
      }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <Button 
            onClick={() => navigate('/pediatrician')}
            variant="nav"
            style={{    padding: '10px 20px',  backdropFilter: 'blur(10px)'
            }}
          >
            ← Back to Doctors
          </Button>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              width: '52px',
              height: '52px',
              borderRadius: '14px',
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              display: 'flex',
              alignItems: 'center', justifyContent: 'center', color: colors.white,
              fontSize: '24px', backdropFilter: 'blur(10px)',
              border: `1px solid rgba(255, 255, 255, 0.3)`
            }}>
              👨‍👩‍👧‍👦
            </div>
            <div>
              <h1 style={{ 
                margin: 0,  fontSize: '24px',   fontWeight: '700', 
                color: colors.white, textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
              }}>
                Family Health Profile
              </h1>
              <p style={{ 
                margin: 0,  fontSize: '14px',  color: 'rgba(255, 255, 255, 0.9)',
                fontWeight: '400'
              }}>
                Manage your family's health records and appointments
              </p>
            </div>
          </div>
        </div>

        <Button 
          onClick={() => navigate('/')}
          variant="nav"
          style={{ 
            padding: '10px 24px',
            backdropFilter: 'blur(10px)'
          }}
        >
          <span style={{ fontSize: '18px' }}></span> Logout
        </Button>
      </div>

      
      <div style={{
        maxWidth: '1200px', margin: '0 auto', padding: '32px 24px'
      }}>
       
        {message.text && (
          <div style={{ background: `linear-gradient(135deg, ${message.type === 'success' ? 'rgba(52, 168, 83, 0.95)' : 
   message.type === 'error' ? 'rgba(234, 67, 53, 0.95)' : 'rgba(66, 133, 244, 0.95)'}, ${message.type === 'success' ? 'rgba(30, 142, 62, 0.95)' : 
    message.type === 'error' ? 'rgba(208, 57, 44, 0.95)' : 'rgba(51, 103, 214, 0.95)'})`,
            color: colors.white,  padding: '18px 28px',
            borderRadius: '12px',  marginBottom: '28px',
            display: 'flex', alignItems: 'center',
            gap: '14px',  boxShadow: '0 6px 20px rgba(0, 0, 0, 0.15)',
            animation: 'slideIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',  borderLeft: `4px solid ${colors.white}`, backdropFilter: 'blur(10px)'
          }}>
           
           
           
            <span style={{ 
              fontSize: '24px',   flexShrink: 0, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))'
            }}>
              {message.type === 'success' ? 'Done' : 
               message.type === 'error' ? 'Error' : '!'}
            </span>
            <span style={{ 
              fontWeight: '600',  fontSize: '15px',
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)'
            }}>
              {message.text}
            </span>
          </div>
        )}

       
        <div style={{
          display: 'flex',
          gap: '4px',
          marginBottom: '36px',
          background: 'rgba(255, 255, 255, 0.9)', borderRadius: '14px',
          padding: '6px', border: `1px solid ${colors.blue200}`,
          boxShadow: '0 4px 20px rgba(26, 115, 232, 0.1)',backdropFilter: 'blur(10px)'
        }}>
          {[
            { id: 'parent', label: 'Parent Info', icon: '👤' }, { id: 'children', label: `Children (${children.length})`, icon: '👶' }, { id: 'appointments', label: `Appointments (${appointments.length})`, icon: '📅' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
       style={{
                flex: 1,
                background: activeTab === tab.id 
                  ? `linear-gradient(135deg, ${colors.blue500}, ${colors.blue700})` 
                  : 'transparent',
          border: 'none',
           color: activeTab === tab.id ? colors.white : colors.blue700,
       padding: '16px 24px',
       borderRadius: '12px',
         fontSize: '16px',
         fontWeight: '600',
           cursor: 'pointer',
             transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
       display: 'flex',
           alignItems: 'center',
           justifyContent: 'center',
             gap: '12px',
           position: 'relative',
       overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                if (activeTab !== tab.id) {
    e.currentTarget.style.background = colors.blue50; e.currentTarget.style.color = colors.blue600; e.currentTarget.style.transform = 'translateY(-2px)';
                }
              }}
    onMouseLeave={(e) => {
                if (activeTab !== tab.id) {  e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = colors.blue700;   e.currentTarget.style.transform = 'translateY(0)';
                }
              }}
            >
    <span style={{ fontSize: '20px' }}>{tab.icon}</span>
        {tab.label}
            </button>
          ))}
        </div>

        <div 
          ref={scrollRef}
          style={{
            maxHeight: 'calc(100vh - 280px)',  overflowY: 'auto',
            paddingRight: '12px',  scrollBehavior: 'smooth'
          }}
        >
        
    {activeTab === 'parent' && (
   <div style={{ display: 'grid', gap: '28px' }}>
    <div style={{
      display: 'flex',  justifyContent: 'space-between',  alignItems: 'center',
     marginBottom: '12px'
              }}>
                <div>
     <h2 style={{  margin: '0 0 12px 0', 
         color: colors.blue800, fontSize: '28px',
             fontWeight: '700',
                    textShadow: '0 2px 4px rgba(0, 0, 0, 0.05)'
                  }}>
          Parent Information
                  </h2>
                  <p style={{ 
           margin: 0, color: colors.blue600,
       fontSize: '16px', fontWeight: '400'
                  }}>
                    Manage your personal information and contact details
                  </p>
                </div>
                <Button
                  onClick={handleParentEdit}
                  variant={isEditingParent ? 'primary' : 'secondary'}
                  style={{ padding: '14px 32px' }}
                >
   {isEditingParent ? ' Save Changes' : 'Edit Profile'}
                </Button>
              </div>

   <Card variant="blue">
                {isEditingParent ? (
                  <>
                    <div style={{  display: 'grid', 
                      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',gap: '28px', marginBottom: '36px'
                    }}>
                      <div>
            <InfoRow label="Full Name *" isEditing>
               <Input value={parentData.name}
            onChange={(e) => handleParentChange('name', e.target.value)}
              placeholder="Enter your full name"
                          />
                        </InfoRow>
                      </div>
                      
             <div>
         <InfoRow label="National ID *" isEditing>
            <Input
                  value={parentData.nationalId}
              onChange={(e) => handleParentChange('nationalId', e.target.value)}  placeholder="29506180101234"
                          />
                           </InfoRow>
                           </div>

                           <div>  <InfoRow label="Phone Number *" isEditing>
                            <Input
                            type="tel"  value={parentData.phone}
                            onChange={(e) => handleParentChange('phone', e.target.value)} placeholder="+201012345678"
                            />
                           </InfoRow>
                            </div>

                          <div>
                          <InfoRow label="Email Address *" isEditing>
                          <Input
                            type="email"
                            value={parentData.email}
                            onChange={(e) => handleParentChange('email', e.target.value)}
                            placeholder="email@gmail.com"
                               />
                            </InfoRow>
                           </div>

                          <div>
                          <InfoRow label="Address (Governorate) *" isEditing>
                           <Select
                            value={parentData.address.split(', ')[2] || ''}
                            onChange={(e) => handleParentChange('address', `123 Street, District, ${e.target.value}, Egypt`)}
                            options={[
                              { value: '', label: 'Select Governorate' },
                              ...governorates.map(gov => ({ value: gov, label: gov }))
                            ]}
                          />
                        </InfoRow>
                      </div>

                           <div>
                           <InfoRow label="Blood Type" isEditing>
                          <Select
                            value={parentData.bloodType}
                            onChange={(e) => handleParentChange('bloodType', e.target.value)}
                            options={[
                              { value: 'A+', label: 'A+' },
                              { value: 'A-', label: 'A-' },
                              { value: 'B+', label: 'B+' },
                              { value: 'B-', label: 'B-' },
                              { value: 'O+', label: 'O+' },
                              { value: 'O-', label: 'O-' },
                              { value: 'AB+', label: 'AB+' },
                              { value: 'AB-', label: 'AB-' }
                            ]}
                           />
                          </InfoRow>
                           </div>

                      <div>
     <InfoRow label="Emergency Contact" isEditing>
       <Input
       type="tel"
       value={parentData.emergencyContact}
       onChange={(e) => handleParentChange('emergencyContact', e.target.value)}
       placeholder="+201112223344"
             />
         </InfoRow>
       </div>

       <div>
       <InfoRow label="Occupation" isEditing>
       <Input
       value={parentData.occupation}
       onChange={(e) => handleParentChange('occupation', e.target.value)}
      placeholder="Your occupation"
          />
       </InfoRow>
        </div>
        </div>

        <div style={{   display: 'flex', 
         gap: '16px', justifyContent: 'flex-end',
           paddingTop: '28px',
           borderTop: `2px solid ${colors.blue200}`
             }}>
            <Button
              onClick={() => setIsEditingParent(false)}
               variant="outline"
               style={{ padding: '14px 32px' }}
                      >
                Cancel
               </Button>
               <Button
                onClick={saveParentData}
                variant="primary"
                style={{ padding: '14px 32px' }}
                      >
                Save Changes
                </Button>
             </div>
                  </>
                ) : (
         <div style={{ 
          display: 'grid', 
         gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
           gap: '36px 56px'
                  }}>
           <div style={{ display: 'grid', gap: '28px' }}>  <InfoRow label="Full Name" value={parentData.name} />
           <InfoRow label="National ID" value={parentData.nationalId} />  <InfoRow label="Phone Number" value={parentData.phone} />
                    </div>
                    
           <div style={{ display: 'grid', gap: '28px' }}>  <InfoRow label="Email Address" value={parentData.email} />
         <InfoRow label="Address" value={parentData.address} />  <InfoRow label="Emergency Contact" value={parentData.emergencyContact} />
                    </div>
                    
           <div style={{ display: 'grid', gap: '28px' }}> <InfoRow label="Blood Type" value={parentData.bloodType} />
             <InfoRow label="Occupation" value={parentData.occupation} />
             <InfoRow label="Marital Status" value={parentData.maritalStatus} />
              </div>
              </div>
                )}
              </Card>

             
                               <Card variant="lightBlue" style={{ 
                                borderLeft: `6px solid ${colors.warning}`,
                                 position: 'relative',
                                  overflow: 'hidden'
                                   }}>
                                    <div style={{ 
                               position: 'absolute',
                                   top: '-50px',
                             right: '-50px',
                             width: '150px',
                               height: '150px',
                             background: `radial-gradient(circle, ${colors.warning}20, transparent 70%)`,
                             borderRadius: '50%'
                                  }} />
                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px', position: 'relative', zIndex: 1 }}>
                              <div style={{
                                 backgroundColor: '#fef7e0',
                                   borderRadius: '12px',
                                    padding: '16px',
                                 color: colors.warning,
                                 fontSize: '24px',
                                boxShadow: '0 4px 12px rgba(251, 188, 4, 0.2)'
                                  }}>
                                       ℹ️
                                  </div>
                                <div style={{ flex: 1 }}>
                                <h3 style={{ 
                                  margin: '0 0 16px 0', 
                                   color: colors.blue800,
                                     fontSize: '20px',
                                   fontWeight: '700'
                                   }}>
                                 Important Information
                                       </h3>
     <ul style={{ 
        margin: 0, 
       paddingLeft: '24px',   color: colors.blue700, display: 'grid',
       gap: '12px',  fontSize: '15px'
                    }}>
         <li>Keep your contact information updated for emergency communications</li>  <li>Valid Egyptian National ID is required for all medical services</li>
           <li>Emergency contact should be someone available 24/7</li>
           <li>Blood type information is crucial for emergency medical care</li> </ul>
           </div>
          </div>
         </Card>
         </div>
          )}

         
    {activeTab === 'children' && (
    <div style={{ display: 'grid', gap: '28px' }}>
   <div style={{  display: 'flex',
    justifyContent: 'space-between',
      alignItems: 'center'  }}>
         <div> <h2 style={{ 
      margin: '0 0 12px 0', color: colors.blue800, 
       fontSize: '28px', fontWeight: '700'
         }}>  Children's Health Profiles
         </h2>
       <p style={{ 
       margin: 0, 
       color: colors.blue600,
       fontSize: '16px'
                  }}>     Manage your children's information and medical history
        </p>
         </div>
           <Button
         onClick={handleAddChild}
         variant="primary"
           style={{ padding: '14px 32px' }}
                >
              <span style={{ fontSize: '20px' }}>+</span> Add Child
                </Button>
              </div>

            
                             {isAddingChild && (  <Card variant="blue" style={{ 
                                 border: `2px solid ${colors.blue500}`,  boxShadow: `0 0 0 4px ${colors.blue500}15`,
                                 position: 'relative',  overflow: 'hidden'
                                    }}>
                                <div style={{  display: 'flex', 
                              alignItems: 'center', gap: '16px',
                                marginBottom: '28px'
                                }}>
                                 <div style={{  backgroundColor: colors.blue100,
                                borderRadius: '12px',  padding: '14px',
                                color: colors.blue600,  fontSize: '24px',  boxShadow: '0 4px 12px rgba(26, 115, 232, 0.2)'
                                   }}>
                                       👶
                                  </div>
                               <h3 style={{ 
                                  margin: 0, 
                                color: colors.blue800,
                                fontSize: '22px'
                                 }}>
                                  Add New Child
                                 </h3>
                                 </div>

      <div style={{
     display: 'grid',
     gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
       gap: '24px',
       marginBottom: '36px'
            }}>
        <div>
        <InfoRow label="Child's Name *" isEditing>
        <Input
         value={newChild.name}
          onChange={(e) => handleNewChildChange('name', e.target.value)}
          placeholder="Enter child's full name"
              />
           </InfoRow>
           </div>

            <div>
            <InfoRow label="Birth Date *" isEditing>
           <Input
           type="date"
            value={newChild.birthDate}
             onChange={(e) => handleNewChildChange('birthDate', e.target.value)}
            max={new Date().toISOString().split('T')[0]}
                        />
                   </InfoRow>
                    </div>

                 <div>
                <InfoRow label="Gender *" isEditing>
                  <Select
                  value={newChild.gender}
                    onChange={(e) => handleNewChildChange('gender', e.target.value)}
                    options={[
                     { value: 'male', label: 'Male' },
                    { value: 'female', label: 'Female' }
                          ]}
                        />
                       </InfoRow>
                       </div>

                             <div>
                             <InfoRow label="Blood Type" isEditing>
                             <Select    value={newChild.bloodType}
                             onChange={(e) => handleNewChildChange('bloodType', e.target.value)}
                          options={[
                            { value: 'A+', label: 'A+' }, { value: 'A-', label: 'A-' },
                            { value: 'B+', label: 'B+' }, { value: 'B-', label: 'B-' },
                            { value: 'O+', label: 'O+' }, { value: 'O-', label: 'O-' },
                            { value: 'AB+', label: 'AB+' },{ value: 'AB-', label: 'AB-' }
                          ]}
                        />
                             </InfoRow>
                             </div>

             <div>
            <InfoRow label="Weight (kg)" isEditing>
             <Input
              type="number"
              value={newChild.weight}
                onChange={(e) => handleNewChildChange('weight', e.target.value)}
                 placeholder="e.g., 18"
                  />
                 </InfoRow>
                    </div>

                <div>
                 <InfoRow label="Height (cm)" isEditing>
                 <Input
                  type="number"
                  value={newChild.height}
                   onChange={(e) => handleNewChildChange('height', e.target.value)}
                   placeholder="e.g., 110"
                    />
                    </InfoRow>
                    </div>

                    <div>
                     <InfoRow label="National ID (Optional)" isEditing>
                      <Input
                      value={newChild.nationalId}
                      onChange={(e) => handleNewChildChange('nationalId', e.target.value)}
                       placeholder="Egyptian National ID"
                       maxLength="14"
                        />
                      </InfoRow>
                    </div>
                  </div>

                  <div style={{ 
                    display: 'flex', 
                    gap: '16px',
                    justifyContent: 'flex-end'
                  }}>
         <Button
            onClick={() => setIsAddingChild(false)}
              variant="outline"
                style={{ padding: '14px 32px' }}
                    >
                      Cancel
                    </Button>
                    <Button
               onClick={saveNewChild}
                      variant="primary"
                      style={{ padding: '14px 32px' }}
                    >
                      Add Child
                    </Button>
                  </div>
                </Card>
              )}

      {children.length > 0 ? (
     <div style={{ display: 'grid', gap: '24px' }}>
                  {children.map((child) => (
                    <Card key={child.id} variant="default">
                      
       <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        marginBottom: '28px'
                      }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                          <div style={{
                            width: '72px',
                            height: '72px',
                            borderRadius: '16px',
                            background: child.gender === 'male' 
                              ? `linear-gradient(135deg, ${colors.blue400}, ${colors.blue600})` 
                              : `linear-gradient(135deg, #ffb6c1, #ff69b4)`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: colors.white,
                            fontSize: '32px',
                            flexShrink: 0,
                            boxShadow: '0 6px 20px rgba(26, 115, 232, 0.3)'
                          }}>
                            {child.gender === 'male' ? 'M' : 'F'}
          </div>
          <div>
                            <h3 style={{ 
                              margin: '0 0 8px 0', 
                              color: colors.blue800,
                              fontSize: '24px'
                            }}>
                              {child.name}
                            </h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                              <span style={{ 
                                color: colors.blue600,
                                fontSize: '15px',
                                fontWeight: '500'
                              }}>
                                {child.age} years • {formatDate(child.birthDate)}
                              </span>
                              <StatusBadge status={child.bloodType} />
          </div>
          </div>
           </div>

           <div style={{ display: 'flex', gap: '12px', flexShrink: 0 }}>
                          <Button
                            onClick={() => handleEditChild(child.id)}
                            variant="secondary"
                            style={{ padding: '12px 24px' }}
                          >
                            Edit
                          </Button>
              <Button
                            onClick={() => handleDeleteChild(child.id)}
                            variant="danger"
                            style={{ padding: '12px 24px' }}
                          >
                            Delete
                          </Button>
                </div>
                </div>

                     
                      {editingChildId === child.id && (
            <Card variant="lightBlue" style={{ marginBottom: '28px' }}>
                          <h4 style={{ 
                            margin: '0 0 20px 0', 
                            color: colors.blue800,
                            fontSize: '18px'
                          }}>
                            Edit Child Information
                          </h4>
         <div style={{
                            display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                            gap: '20px',
                            marginBottom: '24px'
                          }}>
                <div>
                 <InfoRow label="Name *" isEditing>
                   <Input
                                  value={newChild.name}
                                  onChange={(e) => handleNewChildChange('name', e.target.value)}
                                />
                   </InfoRow>
                   </div>
                            
                   <div>
              <InfoRow label="Birth Date *" isEditing>
                   <Input
                                  type="date"
                                  value={newChild.birthDate}
                                  onChange={(e) => handleNewChildChange('birthDate', e.target.value)}
                                />
                  </InfoRow>
                            </div>
                            
                <div>
        <InfoRow label="Gender *" isEditing>
                                <Select
                                  value={newChild.gender}
                                  onChange={(e) => handleNewChildChange('gender', e.target.value)}
                                  options={[
                        { value: 'male', label: 'Male' },
                { value: 'female', label: 'Female' }
                                  ]}
                                />
                 </InfoRow>
                            </div>
                          </div>
                          
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                            <Button
                   onClick={() => setEditingChildId(null)}
                              variant="outline"
                              style={{ padding: '12px 24px' }}
                            >
                              Cancel
                            </Button>
         <Button
                              onClick={saveChildEdit}
                              variant="primary"
                              style={{ padding: '12px 24px' }}
                            >
                              Save Changes
                            </Button>
           </div>
                        </Card>
                      )}

                    
      <div style={{
               display: 'grid',
       gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                 gap: '28px',
                        marginBottom: '36px',
                 padding: '24px',
                        background: `linear-gradient(135deg, ${colors.blue50}, ${colors.blue100})`,
                  borderRadius: '12px',
                        border: `1px solid ${colors.blue200}`
                      }}>
               <InfoRow label="Gender" value={child.gender === 'male' ? 'Male' : 'Female'} />
                        <InfoRow label="Weight & Height" value={`${child.weight}, ${child.height}`} />
               <InfoRow label="Blood Type" value={child.bloodType} />
                        <InfoRow label="National ID" value={child.nationalId} />
                      </div>

                     
                      <div>
             <div style={{
                          display: 'flex',
                  justifyContent: 'space-between',
                          alignItems: 'center',
              marginBottom: '24px',
                          paddingBottom: '16px',
                          borderBottom: `2px solid ${colors.blue200}`
                        }}>
                          <h4 style={{ 
                   margin: 0, 
                            color: colors.blue800,
                 fontSize: '20px'
                          }}>
                            Medical History
                          </h4>
                          <Button
                  onClick={() => handleAddMedicalHistory(child.id)}
                variant="secondary"
                            style={{ padding: '12px 24px' }}
                          >
                            <span style={{ fontSize: '18px' }}>+</span> Add History
                          </Button>
                        </div>

                       
            {editingMedicalHistoryId === child.id && (
                          <Card variant="lightBlue" style={{ marginBottom: '24px' }}>
                            <h5 style={{ 
                      margin: '0 0 20px 0', 
                color: colors.blue800,
                              fontSize: '18px'
                            }}>
                              Add Medical History
                            </h5>
                            <div style={{
                              display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                 gap: '20px',
                              marginBottom: '24px'
                            }}>
                              <div>
                                <InfoRow label="Condition *" isEditing>
                         <Input
                                    value={newMedicalHistory.condition}
                   onChange={(e) => handleMedicalHistoryChange('condition', e.target.value)}
                                    placeholder="e.g., Asthma, Allergy"
                                  />
                                </InfoRow>
                        </div>
                         
                              <div>
             <InfoRow label="Diagnosis Date *" isEditing>
                                  <Input
                                    type="date"
                       value={newMedicalHistory.diagnosisDate}
            onChange={(e) => handleMedicalHistoryChange('diagnosisDate', e.target.value)}
                                    max={new Date().toISOString().split('T')[0]}
                                  />
                                         </InfoRow>
                                        </div>
                              
                                             <div>
             <InfoRow label="Status" isEditing>
                                  <Select
                                    value={newMedicalHistory.status}
                                    onChange={(e) => handleMedicalHistoryChange('status', e.target.value)}
                                    options={[
                      { value: 'Active', label: 'Active' },
               { value: 'Resolved', label: 'Resolved' },
            { value: 'Controlled', label: 'Controlled' }
                                    ]}
                                  />
                  </InfoRow>
                              </div>
                            </div>
                            
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                   <Button
               onClick={() => setEditingMedicalHistoryId(null)}
              variant="outline"
           style={{ padding: '12px 24px' }}
                              >
                                Cancel
                     </Button>
                              <Button
           onClick={() => saveMedicalHistory(child.id)}
                       variant="primary"
                                style={{ padding: '12px 24px' }}
                              >
                                Save History
                                  </Button>
                                  </div>
                                 </Card>
                        )}

           {child.medicalHistory.length > 0 ? (
               <div style={{ display: 'grid', gap: '16px' }}>
                  {child.medicalHistory.map((history) => (
                 <Card key={history.id} variant="lightBlue" style={{ padding: '20px' }}>
                      <div style={{
                             display: 'flex',
                        justifyContent: 'space-between',
                         alignItems: 'flex-start'
                                }}>
                         <div style={{ flex: 1 }}>
                         <div style={{ 
                         display: 'flex', 
                          alignItems: 'center', 
                                 gap: '16px',
                                      marginBottom: '12px'
                                    }}>
                                      <h5 style={{ 
                        margin: 0, 
                color: colors.blue800,
                          fontSize: '18px',
                         fontWeight: '600'
                                }}>
                         {history.condition}
                             </h5>
                             <StatusBadge status={history.status} />
                              </div>
                                    <div style={{ 
                             color: colors.blue600, 
                        fontSize: '15px',
                               display: 'flex',
                                alignItems: 'center',
                                gap: '12px'
                                    }}>
                        <span>Diagnosed: {formatDate(history.diagnosisDate)}</span>
                                    </div>
                             </div>
                             <button
                                    onClick={() => handleDeleteMedicalHistory(child.id, history.id)}
                             style={{
                                                  background: 'transparent',
                                              border: `1px solid ${colors.blue200}`,
                                      color: colors.blue600,
                                              cursor: 'pointer',
                                      fontSize: '24px',
                                             width: '40px',
                                              height: '40px',
                                      display: 'flex',
                                             alignItems: 'center',
                                      justifyContent: 'center',
                                      borderRadius: '10px',
                                      transition: 'all 0.3s'
                                    }}
                                               onMouseEnter={(e) => {
                                               e.currentTarget.style.color = colors.danger;
                                              e.currentTarget.style.backgroundColor = '#fce8e6';
                                             e.currentTarget.style.borderColor = colors.danger;
                                      e.currentTarget.style.transform = 'scale(1.1)';
                                    }}
                 onMouseLeave={(e) => {
                     e.currentTarget.style.color = colors.blue600;
                          e.currentTarget.style.backgroundColor = 'transparent';
               e.currentTarget.style.borderColor = colors.blue200;
                       e.currentTarget.style.transform = 'scale(1)';
                                    }}
                                  >
                                    ×
                                      </button>
                                      </div>
                                     </Card>
                                      ))}
                                    </div>
                                    ) : (
                                   <Card variant="lightBlue" style={{ 
                                   padding: '40px',
                                  textAlign: 'center',
                                   background: `linear-gradient(135deg, ${colors.blue50}, ${colors.blue100})`
                                      }}>
          <div style={{ 
        fontSize: '48px', 
                 marginBottom: '20px',
                       color: colors.blue300
                            }}>
                              🏥
                    </div>
                 <p style={{ 
                      margin: '0 0 12px 0', 
                       fontWeight: '600',
                     color: colors.blue700,
                       fontSize: '18px'
                            }}>
                        No medical history recorded
                            </p>
                       <p style={{ 
                        margin: 0, 
                         color: colors.blue600,
                         fontSize: '15px'
                            }}>
                              Add medical history to keep track of your child's health conditions
                          </p>
                          </Card>
                        )}
                         </div>
                         </Card>
                          ))}
                     </div>
                           ) : (
                      <Card variant="default" style={{ 
                                  textAlign: 'center', 
            padding: '56px 32px',
                           border: `2px dashed ${colors.blue300}`,
                   background: `linear-gradient(135deg, ${colors.blue50}, ${colors.blue100})`
                }}>
   <div style={{
       fontSize: '64px',
      color: colors.blue300,
        marginBottom: '28px'
        }}>
          👶
        </div>
         <h3 style={{ 
          margin: '0 0 16px 0', 
            color: colors.blue800,
                    fontSize: '24px'
                  }}>
          No Children Added
                  </h3>
                  <p style={{                     margin: '0 0 32px 0', 
                               color: colors.blue600,
                              maxWidth: '500px',
                             marginLeft: 'auto',
                              marginRight: 'auto',
                                fontSize: '16px',
                           lineHeight: '1.7'
                  }}>
                    Add your children's profiles to manage their health records and appointments in one convenient place.
                  </p>
                  <Button
                         onClick={handleAddChild}
                         variant="primary"
                         style={{ padding: '16px 40px' }}
                  >
                       Add First Child
                        </Button>
                      </Card>
                         )}
                      </div>
          )}

        
      {activeTab === 'appointments' && (
                    <div style={{ display: 'grid', gap: '28px' }}>
                   <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                      }}>
                      <div>
                  <h2 style={{ 
                    margin: '0 0 12px 0', 
                    color: colors.blue800, 
                    fontSize: '28px',
                    fontWeight: '700'
                      }}>
                    Upcoming Appointments
                  </h2>
                  <p style={{ 
                    margin: 0, 
                    color: colors.blue600,
                    fontSize: '16px'
                     }}>
                    Manage your family's appointments and consultations
                  </p>
                   </div>
                   <Button
                  onClick={() => navigate('/pediatrician')}
                  variant="primary"
                  style={{ padding: '14px 32px' }}
                >
       <span style={{ fontSize: '20px' }}>+</span> Book New
      </Button>
        </div>

      {appointments.length > 0 ? (
       <div style={{ display: 'grid', gap: '20px' }}>
         {appointments.map((apt) => (
             <Card key={apt.id} variant="default">
              <div style={{
              display: 'flex',
                 justifyContent: 'space-between',
               alignItems: 'flex-start',
                marginBottom: '24px'
               }}>
             <div>
               <div style={{ 
                  display: 'flex', 
                    alignItems: 'center', 
                gap: '16px',
               marginBottom: '16px'
                          }}>
               <StatusBadge status={apt.status} />
                            <span style={{ 
                    color: colors.blue600, 
                              fontSize: '15px',
                        fontWeight: '600',
                     backgroundColor: colors.blue50,
                        padding: '6px 12px',
                      borderRadius: '8px'
                            }}>
                        {apt.id}
                            </span>
                     </div>
                    <h3 style={{ 
                 margin: '0 0 12px 0', 
                            color: colors.blue800,
                   fontSize: '22px'
                          }}>
                            {apt.doctorName}
                   </h3>
                          <p style={{ 
                     margin: 0, 
                    color: colors.blue600,
                            fontWeight: '500',
                            fontSize: '16px'
                          }}>
                 {apt.doctorSpecialization}
                          </p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ 
                       color: colors.blue800, 
                            fontWeight: '700',
                     fontSize: '20px',
                            marginBottom: '8px'
                          }}>
                            {formatDate(apt.date)}
                          </div>
                          <div style={{ 
                            color: colors.blue600, 
                            fontSize: '16px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            justifyContent: 'flex-end'
                          }}>
                            <span style={{ 
                              backgroundColor: colors.blue100,
                              padding: '6px 12px',
                              borderRadius: '8px',
                              fontWeight: '500'
                            }}> {apt.time}</span>
                          </div>
                        </div>
                      </div>

                      <div style={{
                        background: `linear-gradient(135deg, ${colors.blue50}, ${colors.blue100})`,
                        borderRadius: '12px',
                        padding: '20px',
                        marginBottom: '28px',
                        borderLeft: `6px solid ${colors.blue500}`
                      }}>
                        <div style={{ 
                          color: colors.blue700, 
                          fontSize: '15px',
                          marginBottom: '12px',
                          fontWeight: '600'
                        }}>
                          Reason for visit
                        </div>
                        <div style={{ 
                          color: colors.blue800,
                          lineHeight: '1.7',
                          fontSize: '16px'
                        }}>
                          {apt.reason}
                        </div>
                      </div>

                      <div style={{ 
                        display: 'flex', 
                        gap: '16px',
                        justifyContent: 'flex-end',
                        paddingTop: '24px',
                        borderTop: `2px solid ${colors.blue200}`
                      }}>
                        <Button
                          onClick={() => viewAppointmentDetails(apt.id)}
                          variant="secondary"
                          style={{ padding: '14px 32px' }}
                        >
                          View Details
                        </Button>
                        {(apt.status === 'Scheduled' || apt.status === 'Confirmed') && (
                          <Button
                            onClick={() => cancelAppointment(apt.id)}
                            variant="outline"
                            style={{ 
                              color: colors.danger, 
                              borderColor: colors.danger,
                              padding: '14px 32px'
                            }}
                          >
                            Cancel Appointment
                          </Button>
                        )}
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card variant="default" style={{ 
                  textAlign: 'center', 
                  padding: '56px 32px',
                  border: `2px dashed ${colors.blue300}`,
                  background: `linear-gradient(135deg, ${colors.blue50}, ${colors.blue100})`
                }}>
                  <div style={{
                    fontSize: '64px',
                    color: colors.blue300,
                    marginBottom: '28px'
                  }}>
                    📅
                  </div>
                  <h3 style={{ 
                    margin: '0 0 16px 0', 
                    color: colors.blue800,
                    fontSize: '24px'
                  }}>
                    No Appointments Yet
                  </h3>
                  <p style={{ 
                    margin: '0 0 32px 0', 
                    color: colors.blue600,
                    maxWidth: '500px',
                    marginLeft: 'auto',
                    marginRight: 'auto',
                    fontSize: '16px',
                    lineHeight: '1.7'
                  }}>
                    Book your first appointment to get started with pediatric care for your children.
                  </p>
                  <Button
                    onClick={() => navigate('/pediatrician')}
                    variant="primary"
                    style={{ padding: '16px 40px' }}
                  >
                    Find a Pediatrician
                  </Button>
                </Card>
              )}

            
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '20px',
                marginTop: '12px'
              }}>
                <Card variant="lightBlue" style={{ textAlign: 'center' }}>
                  <div style={{ 
                    color: colors.blue600, 
                    fontSize: '32px',
                    marginBottom: '12px',
                    fontWeight: '700'
                  }}>
                    {appointments.filter(a => a.status === 'Scheduled' || a.status === 'Confirmed').length}
                  </div>
                  <div style={{ 
                    color: colors.blue700, 
                    fontSize: '16px',
                    fontWeight: '600'
                  }}>
                    Upcoming
                  </div>
                </Card>
                <Card variant="lightBlue" style={{ textAlign: 'center' }}>
                  <div style={{ 
                    color: colors.success, 
                    fontSize: '32px',
                    marginBottom: '12px',
                    fontWeight: '700'
                  }}>
                    {appointments.filter(a => a.status === 'Completed').length}
                  </div>
                  <div style={{ 
                    color: colors.blue700, 
                    fontSize: '16px',
                    fontWeight: '600'
                  }}>
                    Completed
                  </div>
                </Card>
                <Card variant="lightBlue" style={{ textAlign: 'center' }}>
                  <div style={{ 
                    color: colors.danger, 
                    fontSize: '32px',
                    marginBottom: '12px',
                    fontWeight: '700'
                  }}>
                    {appointments.filter(a => a.status === 'Cancelled').length}
                  </div>
                  <div style={{ 
                    color: colors.blue700, 
                    fontSize: '16px',
                    fontWeight: '600'
                  }}>
                    Cancelled
                  </div>
                </Card>
              </div>
            </div>
          )}
        </div>
      </div>

     
      <button
        onClick={scrollUp}
        style={{
          position: 'fixed',
          bottom: '140px',
          right: '40px',
          background: `linear-gradient(135deg, ${colors.blue500}, ${colors.blue700})`,
          border: `2px solid rgba(255, 255, 255, 0.3)`,
          color: colors.white,
          fontSize: '24px',
          cursor: 'pointer',
          padding: '0',
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 32px rgba(26, 115, 232, 0.4)',
          zIndex: 100,
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          backdropFilter: 'blur(10px)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-4px) scale(1.1)';
          e.currentTarget.style.boxShadow = '0 12px 40px rgba(26, 115, 232, 0.6)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0) scale(1)';
          e.currentTarget.style.boxShadow = '0 8px 32px rgba(26, 115, 232, 0.4)';
        }}
      >
        ↑
      </button>

      <button
        onClick={scrollDown}
        style={{
          position: 'fixed',
          bottom: '70px',
          right: '40px',
          background: `linear-gradient(135deg, ${colors.blue500}, ${colors.blue700})`,
          border: `2px solid rgba(255, 255, 255, 0.3)`,
          color: colors.white,
          fontSize: '24px',
          cursor: 'pointer',
          padding: '0',
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 32px rgba(26, 115, 232, 0.4)',
          zIndex: 100,
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          backdropFilter: 'blur(10px)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-4px) scale(1.1)';
          e.currentTarget.style.boxShadow = '0 12px 40px rgba(26, 115, 232, 0.6)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0) scale(1)';
          e.currentTarget.style.boxShadow = '0 8px 32px rgba(26, 115, 232, 0.4)';
        }}
      >
        ↓
      </button>

      

     
      <style>
        {`
          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateY(-20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }

          input:focus, select:focus {
            outline: none;
            border-color: ${colors.blue500} !important;
            box-shadow: 0 0 0 4px ${colors.blue500}20 !important;
            transform: translateY(-1px);
          }

          ::-webkit-scrollbar {
            width: 12px;
            height: 12px;
          }

          ::-webkit-scrollbar-track {
            background: rgba(232, 240, 254, 0.5);
            border-radius: 8px;
          }

          ::-webkit-scrollbar-thumb {
            background: ${colors.blue400};
            border-radius: 8px;
            border: 2px solid rgba(232, 240, 254, 0.5);
          }

          ::-webkit-scrollbar-thumb:hover {
            background: ${colors.blue500};
          }

         
    input[type="number"]::-webkit-inner-spin-button,
          input[type="number"]::-webkit-outer-spin-button {
            -webkit-appearance: none;
            margin: 0;
          }

          input[type="number"] {
            -moz-appearance: textfield;
          }

          
          * {
   transition: background-color 0.3s ease, 
            border-color 0.3s ease, 
          transform 0.3s ease, 
                        box-shadow 0.3s ease;
          }

        
    ::selection {
       background-color: ${colors.blue500}40;
       color: ${colors.blue800};
          }

          html {
            scroll-behavior: smooth;
          }
        `}
      </style>
    </div>
  );
}

export default ParentProfilePage;