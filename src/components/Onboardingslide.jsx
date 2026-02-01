import React from 'react';

function OnboardingSlide({ 
  title, 
  description, 
  imageURL,
  buttonText, 
  backgroundColor, 
  onNext, 
  currentSlide, 
  totalSlides,
  onDotClick 
}) {
  return (
    <div style={{
      background: `linear-gradient(135deg, ${backgroundColor} 0%, ${backgroundColor}80 100%)`,
      width: '100vw',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      padding: '20px',
      overflow: 'hidden',
      backdropFilter: 'blur(10px)'
    }}>
     
      <div style={{
        position: 'absolute',
        top: '-50px',
        right: '-50px',
        width: '300px',
        height: '300px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(30, 136, 229, 0.15) 0%, transparent 70%)',
        zIndex: 0
      }} />
      
      <div style={{
        position: 'absolute',
        bottom: '-100px',
        left: '-100px',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(100, 181, 246, 0.1) 0%, transparent 70%)',
        zIndex: 0
      }} />
     
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '100%',
        width: '100%',
        maxWidth: '500px',
        padding: '60px 20px 40px',
        position: 'relative',
        zIndex: 1
      }}>
       
        <div style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
          paddingTop: '20px'
        }}>
          
          <div style={{
            position: 'absolute',
            top: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #1e88e5, #42a5f5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '28px',
            boxShadow: '0 8px 25px rgba(30, 136, 229, 0.3)',
            animation: 'float 3s ease-in-out infinite'
          }}>
            {currentSlide === 0 ? '👶' : currentSlide === 1 ? '📅' : '👨‍⚕️'}
          </div>
        </div>
        
       
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          paddingTop: '40px'
        }}>
          
          <div style={{
            width: '100%',
            maxWidth: '320px',
            height: '320px',
            marginBottom: '50px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            animation: 'slideUp 0.8s ease-out'
          }}>
            <div style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              background: 'linear-gradient(135deg, #1e88e5, #42a5f5)',
              borderRadius: '30px',
              transform: 'rotate(5deg)',
              opacity: 0.1,
              zIndex: 0
            }} />
            
            {imageURL ? (
              <div style={{
                width: '100%',
                height: '100%',
                borderRadius: '30px',
                overflow: 'hidden',
                boxShadow: '0 20px 50px rgba(30, 136, 229, 0.2)',
                border: '3px solid rgba(255, 255, 255, 0.8)',
                position: 'relative',
                zIndex: 1,
                transform: 'rotate(-2deg)'
              }}>
                <img 
                  src={imageURL} 
                  alt={title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                />
              </div>
            ) : (
              <div style={{
                width: '100%',
                height: '100%',
                background: 'linear-gradient(135deg, #1e88e5, #42a5f5)',
                borderRadius: '30px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '80px',
                boxShadow: '0 20px 50px rgba(30, 136, 229, 0.3)',
                border: '3px solid rgba(255, 255, 255, 0.8)',
                position: 'relative',
                zIndex: 1
              }}>
                {currentSlide === 0 ? '🏥' : currentSlide === 1 ? '📱' : '❤️'}
              </div>
            )}
          </div>
          
         
          <h1 style={{
            color: '#0d47a1',
            fontSize: 'clamp(36px, 7vw, 46px)',
            fontWeight: '800',
            marginBottom: '20px',
            lineHeight: '1.2',
            padding: '0 10px',
            background: 'linear-gradient(135deg, #0d47a1, #1e88e5)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 2px 10px rgba(30, 136, 229, 0.15)',
            animation: 'fadeIn 0.8s ease-out 0.3s both'
          }}>
            {title}
          </h1>
          
         
          <p style={{
            color: '#37474f',
            fontSize: 'clamp(18px, 3.5vw, 20px)',
            lineHeight: '1.6',
            padding: '0 15px',
            marginBottom: '50px',
            maxWidth: '400px',
            fontWeight: '400',
            animation: 'fadeIn 0.8s ease-out 0.5s both'
          }}>
            {description}
          </p>
          
         
          <div style={{
            display: 'flex',
            gap: '15px',
            marginBottom: '30px',
            justifyContent: 'center',
            animation: 'fadeIn 0.8s ease-out 0.7s both'
          }}>
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => onDotClick(index)}
                style={{
                  width: '14px',
                  height: '14px',
                  borderRadius: '50%',
                  background: index === currentSlide 
                    ? 'linear-gradient(135deg, #1e88e5, #42a5f5)' 
                    : 'rgba(30, 136, 229, 0.2)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  transform: index === currentSlide ? 'scale(1.2)' : 'scale(1)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  if (index !== currentSlide) {
                    e.currentTarget.style.background = 'rgba(30, 136, 229, 0.4)';
                    e.currentTarget.style.transform = 'scale(1.1)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (index !== currentSlide) {
                    e.currentTarget.style.background = 'rgba(30, 136, 229, 0.2)';
                    e.currentTarget.style.transform = 'scale(1)';
                  }
                }}
              >
                {index === currentSlide && (
                  <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: 'white',
                    boxShadow: '0 0 5px rgba(255, 255, 255, 0.8)'
                  }} />
                )}
              </button>
            ))}
          </div>
          
         
          <div style={{
            width: '200px',
            height: '4px',
            background: 'rgba(30, 136, 229, 0.1)',
            borderRadius: '2px',
            marginBottom: '40px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${((currentSlide + 1) / totalSlides) * 100}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #1e88e5, #42a5f5)',
              borderRadius: '2px',
              transition: 'width 0.5s ease',
              boxShadow: '0 0 10px rgba(30, 136, 229, 0.5)'
            }} />
          </div>
        </div>
        
       
        <div style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px'
        }}>
         
          <button
            onClick={onNext}
            style={{
              background: 'linear-gradient(135deg, #1e88e5, #42a5f5)',
              color: 'white',
              border: 'none',
              borderRadius: '30px',
              padding: '20px 60px',
              fontSize: 'clamp(18px, 4vw, 20px)',
              fontWeight: 'bold',
              cursor: 'pointer',
              boxShadow: '0 15px 35px rgba(30, 136, 229, 0.3)',
              transition: 'all 0.3s ease',
              width: '100%',
              maxWidth: '320px',
              position: 'relative',
              overflow: 'hidden',
              zIndex: 1,
              animation: 'fadeIn 0.8s ease-out 0.9s both'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(30, 136, 229, 0.4)';
              e.currentTarget.style.background = 'linear-gradient(135deg, #1565c0, #1e88e5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 15px 35px rgba(30, 136, 229, 0.3)';
              e.currentTarget.style.background = 'linear-gradient(135deg, #1e88e5, #42a5f5)';
            }}
          >
            <div style={{
              position: 'absolute',
              top: 0,
              left: '-100%',
              width: '100%',
              height: '100%',
              background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)',
              transition: 'left 0.5s ease'
            }} 
            onMouseEnter={(e) => {
              e.currentTarget.style.left = '100%';
            }}
            />
            
            {buttonText}
            
            <span style={{
              marginLeft: '10px',
              fontSize: '20px',
              transition: 'transform 0.3s ease',
              display: 'inline-block'
            }}>
              →
            </span>
          </button>
          
          
          <div style={{
            color: '#546e7a',
            fontSize: '14px',
            fontWeight: '500',
            opacity: 0.7,
            animation: 'fadeIn 0.8s ease-out 1s both'
          }}>
            {currentSlide + 1} / {totalSlides}
          </div>
        </div>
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
              transform: translateX(-50%) translateY(0px);
            }
            50% {
              transform: translateX(-50%) translateY(-10px);
            }
          }
        `}
      </style>
    </div>
  );
}

export default OnboardingSlide;