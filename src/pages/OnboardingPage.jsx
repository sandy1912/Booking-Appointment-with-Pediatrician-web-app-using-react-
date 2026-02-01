import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import OnboardingSlide from '../components/Onboardingslide';
import '../App.css';
import onboarding1 from '../assets/pediatrician1.jpg';
import onboarding2 from '../assets/pedia2.jpg';
import onboarding3 from '../assets/pedia3.jpg';

function OnboardingPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const navigate = useNavigate(); 
  
              const slides = [
                             {
 title: "Welcome to Child Care",
 description: "Your trusted partner in pediatric healthcare. We provide compassionate care for your child's health and well-being.",
 imageURL: onboarding1, 
   buttonText: "Next",
   backgroundColor: "#E3F2FD" 
    },
                        {
                     title: "Easy Appointment Booking",
                      description: "Book your child's appointment in just a few clicks with our simple and intuitive online booking system.",
                     imageURL: onboarding2, 
                     buttonText: "Continue",
                       backgroundColor: "#E1F5FE" 
                               },
    {
      title: "Expert Pediatric Care",
              description: "Our team of certified pediatricians provides comprehensive healthcare for children of all ages.",
           imageURL: onboarding3,
           buttonText: "Get Started",
                   backgroundColor: "#E8F5E9" 
    }
  ];

          const handleNext = () => {
             if (isAnimating) return;
    
              setIsAnimating(true);
    
   
    if (currentSlide < slides.length - 1) {
      setTimeout(() => {
        setCurrentSlide(currentSlide + 1);
        setIsAnimating(false);
      }, 300);
    } else {
      
             setTimeout(() => {
            navigate('/signup');
          }, 300);
    }
  };

            const handleSkip = () => {
          if (isAnimating) return;
    
           setIsAnimating(true);
           setTimeout(() => {
            navigate('/signup');
            }, 300);
              };

         const goToSlide = (index) => {
         if (isAnimating || index === currentSlide) return;
    
          setIsAnimating(true);
           setTimeout(() => {
          setCurrentSlide(index);
            setIsAnimating(false);
           }, 300);
            };

  return (
    <div style={{
     position: 'relative',
    width: '100vw',
     height: '100vh',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)'
    }}>
     
              <button 
             onClick={handleSkip}
              style={{
                   position: 'fixed',
             top: '30px',
               right: '30px',
      background: 'rgba(255, 255, 255, 0.15)',
    border: '2px solid rgba(30, 136, 229, 0.3)',
      color: '#0d47a1',
        fontSize: '16px',
       cursor: 'pointer',
      padding: '12px 28px',
          fontWeight: '600',
        zIndex: 1000,
        borderRadius: '25px',
          transition: 'all 0.3s ease',
      backdropFilter: 'blur(10px)',
          boxShadow: '0 8px 20px rgba(30, 136, 229, 0.15)',
          animation: 'fadeIn 0.8s ease-out'
        }}
                 onMouseEnter={(e) => {
     e.currentTarget.style.background = 'rgba(30, 136, 229, 0.1)';
            e.currentTarget.style.borderColor = 'rgba(30, 136, 229, 0.5)';
              e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 12px 25px rgba(30, 136, 229, 0.2)';
        }}
        onMouseLeave={(e) => {
               e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
      e.currentTarget.style.borderColor = 'rgba(30, 136, 229, 0.3)';
               e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(30, 136, 229, 0.15)';
        }}
      >
        Skip
        <span style={{
          marginLeft: '8px',
          fontSize: '18px'
        }}>
          →
        </span>
      </button>
      
     
      <div style={{
             position: 'fixed',
             top: '30px',
        left: '30px',
              zIndex: 1000,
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
         background: 'linear-gradient(135deg, #1e88e5, #42a5f5)',
            display: 'flex',
               alignItems: 'center',
             justifyContent: 'center',
                color: 'white',
                  fontSize: '24px',
                 fontWeight: 'bold',
                 boxShadow: '0 6px 15px rgba(30, 136, 229, 0.3)'
          }}>
            👶
          </div>
          <span style={{
            color: '#0d47a1',
                fontSize: '20px',
                 fontWeight: '700',
                textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
          }}>
            ChildCare
          </span>
        </div>
      </div>
      
    
         {currentSlide > 0 && (
        <button
          onClick={() => goToSlide(currentSlide - 1)}
          style={{
                 position: 'fixed',
            left: '30px',
                top: '50%',
            transform: 'translateY(-50%)',
                background: 'rgba(255, 255, 255, 0.9)',
            border: '2px solid rgba(30, 136, 229, 0.3)',
            color: '#1e88e5',
               width: '50px',
            height: '50px',
                borderRadius: '50%',
                    display: 'flex',
            alignItems: 'center',
                 justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 1000,
                 fontSize: '24px',
            transition: 'all 0.3s ease',
                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.1)',
            backdropFilter: 'blur(5px)',
                 animation: 'fadeIn 0.8s ease-out'
          }}
   onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(30, 136, 229, 0.1)';
                        e.currentTarget.style.borderColor = 'rgba(30, 136, 229, 0.6)';
                  e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
            e.currentTarget.style.boxShadow = '0 12px 25px rgba(30, 136, 229, 0.2)';
          }}
             
          
          
                  onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.9)';
                    e.currentTarget.style.borderColor = 'rgba(30, 136, 229, 0.3)';
                               e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
                       e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.1)';
          }}
        >
          ←
        </button>
      )}
      
                   {currentSlide < slides.length - 1 && (
    <button
               onClick={() => goToSlide(currentSlide + 1)}
          style={{
                  position: 'fixed',
            right: '30px',
                     top: '50%',
                  transform: 'translateY(-50%)',
            background: 'rgba(255, 255, 255, 0.9)',
            border: '2px solid rgba(30, 136, 229, 0.3)',
                 color: '#1e88e5',
            width: '50px',
                      height: '50px',
                  borderRadius: '50%',
            display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                   cursor: 'pointer',
            zIndex: 1000,
                fontSize: '24px',
            transition: 'all 0.3s ease',
                    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.1)',
            backdropFilter: 'blur(5px)',
            animation: 'fadeIn 0.8s ease-out'
          }}
                       onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(30, 136, 229, 0.1)';
                            e.currentTarget.style.borderColor = 'rgba(30, 136, 229, 0.6)';
                     e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
            e.currentTarget.style.boxShadow = '0 12px 25px rgba(30, 136, 229, 0.2)';
          }}
    
    
    
          onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.9)';
                          e.currentTarget.style.borderColor = 'rgba(30, 136, 229, 0.3)';
                              e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
            e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.1)';
          }}
        >
          →
        </button>
      )}
      
      
      <div 
        key={currentSlide}
        style={{
          animation: isAnimating ? 'slideOut 0.3s ease-in-out forwards' : 'slideIn 0.5s ease-out'
        }}
      >
        
        
                <OnboardingSlide 
          title={slides[currentSlide].title}
                  description={slides[currentSlide].description}
          imageURL={slides[currentSlide].imageURL}
                      buttonText={slides[currentSlide].buttonText}
                          backgroundColor={slides[currentSlide].backgroundColor}
                   onNext={handleNext}
                               currentSlide={currentSlide}
                                totalSlides={slides.length}
                         onDotClick={goToSlide}
        />
      </div>
      
    
      <style>
        {`
          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateX(30px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          
                  @keyframes slideOut {
                   from {
                  opacity: 1;
                    transform: translateX(0);
            }
            to {
              opacity: 0;
              transform: translateX(-30px);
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
          
        
                     @media (max-width: 768px) {
            .nav-arrow {
              display: none !important;
            }
          }
        `}
      </style>
    </div>
  );
}

export default OnboardingPage;