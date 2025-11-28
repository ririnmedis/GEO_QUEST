import React from 'react';
import { Head, Link } from '@inertiajs/react';

const TipeQuiz: React.FC = () => {
  return (
    <>
      <Head title="Tipe Quiz - GeoQuest" />
      <div style={{ minHeight: '100vh', backgroundColor: '#fefefe', padding: '20px', fontFamily: "'Figtree', 'Arial', sans-serif" }}>
        {/* Title above header */}
        <div style={{ position: 'absolute', top: '10px', left: '20px', fontSize: '1.5rem', fontWeight: 'bold', color: '#222' }}>
          Tipe Quiz
        </div>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', position: 'absolute', top: '20px', left: '20px', gap: '8px' }}>
          <span style={{ color: '#222', fontSize: '2.2rem', fontWeight: '900', letterSpacing: '-1px' }}>GeoQuest</span>
          <span style={{ color: '#222', fontSize: '1.5rem', fontWeight: 'bold', marginLeft: '10px' }}>Quiz</span>
          <img src="/maskot.PNG" alt="Maskot kecil" style={{ width: '50px', height: 'auto' }} />
        </div>
        {/* Title */}
        <div style={{ textAlign: 'center', marginTop: '100px', marginBottom: '50px' }}>
          <h1 style={{
            fontSize: '4rem',
            fontWeight: '900',
            fontFamily: "'Luckiest Guy', 'Figtree', 'Arial', sans-serif",
            background: 'linear-gradient(45deg, #ff69b4, #ff1493)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
            letterSpacing: '2px'
          }}>
            Quiz
          </h1>
        </div>
        {/* Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px' }}>
          <Link
            href="/quiz-level1"
            style={{
              width: '300px',
              padding: '20px',
              background: 'linear-gradient(45deg, #ffb6c1, #ff69b4)',
              color: '#fff5ee',
              border: 'none',
              borderRadius: '50px',
              fontSize: '2rem',
              fontWeight: '900',
              fontFamily: "'Luckiest Guy', 'Figtree', 'Arial', sans-serif",
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(255,105,180,0.3)',
              transition: 'transform 0.2s',
              letterSpacing: '1px',
              textDecoration: 'none',
              display: 'inline-block',
              textAlign: 'center'
            }}
            onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
            onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            Level 1
          </Link>
          <Link
            href="/quiz-level2"
            style={{
              width: '300px',
              padding: '20px',
              background: 'linear-gradient(45deg, #ff69b4, #dc143c)',
              color: '#fff5ee',
              border: 'none',
              borderRadius: '50px',
              fontSize: '2rem',
              fontWeight: '900',
              fontFamily: "'Luckiest Guy', 'Figtree', 'Arial', sans-serif",
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(255,20,147,0.3)',
              transition: 'transform 0.2s',
              letterSpacing: '1px',
              textDecoration: 'none',
              display: 'inline-block',
              textAlign: 'center'
            }}
            onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
            onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            Level 2
          </Link>
          <Link
            href="/quiz-level3"
            style={{
              width: '300px',
              padding: '20px',
              background: 'linear-gradient(45deg, #dc143c, #8b0000)',
              color: '#fff5ee',
              border: 'none',
              borderRadius: '50px',
              fontSize: '2rem',
              fontWeight: '900',
              fontFamily: "'Luckiest Guy', 'Figtree', 'Arial', sans-serif",
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(220,20,60,0.3)',
              transition: 'transform 0.2s',
              letterSpacing: '1px',
              textDecoration: 'none',
              display: 'inline-block',
              textAlign: 'center'
            }}
            onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
            onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            Level 3
          </Link>
        </div>
      </div>
    </>
  );
};

export default TipeQuiz;
