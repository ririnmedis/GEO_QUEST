import React from 'react';
import { router } from '@inertiajs/react';

const LevelQuiz: React.FC = () => {
  const handleLevelSelect = (level: string) => {
    if (level === 'easy') {
      router.visit('/soal-level1.1');
    } else if (level === 'medium') {
      router.visit('/soal-level2.1');
    } else if (level === 'hard') {
      router.visit('/soal-level3.1');
    } else {
      console.log(`Selected level: ${level}`);
    }
  };

  return (
    <div style={{ fontFamily: "'Figtree', 'Arial', sans-serif", textAlign: 'center', padding: '50px 50px 120px 50px', backgroundColor: '#fcfaef', minHeight: '100vh', position: 'relative' }}>
      {/* Header */}
      <div style={{ position: 'absolute', top: '20px', left: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ color: '#222', fontSize: '2.2rem', fontWeight: '900', letterSpacing: '-1px' }}>GeoQuest</span>
        <img src="/maskot.PNG" alt="Maskot kecil" style={{ width: '50px', height: 'auto' }} />
      </div>
      <h1 style={{ color: '#222', fontWeight: '1000', fontSize: '2.2rem', marginTop: '80px' }}>Quiz</h1>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', marginTop: '38px' }}>
        <button
          onClick={() => handleLevelSelect('easy')}
          style={{
            padding: '32px 48px',
            backgroundColor: '#f0d3dbe3',
            color: '#222',
            border: 'none',
            borderRadius: '28px',
            fontSize: '2.2rem',
            fontWeight: '900',
            fontFamily: "'Luckiest Guy', 'Figtree', 'Arial', sans-serif",
            cursor: 'pointer',
            transition: 'background-color 0.2s, color 0.2s',
            boxShadow: '0 6px 24px rgba(168,213,186,0.18)',
            letterSpacing: '2px',
            textShadow: '2px 2px 6px #f0d3db',
          }}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#f095c7a7')}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#f0d3dbe3')}
        >
          Level 1
        </button>
        <button
          onClick={() => handleLevelSelect('medium')}
          style={{
            padding: '32px 48px',
            backgroundColor: '#F0D3DB',
            color: '#222',
            border: 'none',
            borderRadius: '28px',
            fontSize: '2.2rem',
            fontWeight: '900',
            fontFamily: "'Luckiest Guy', 'Figtree', 'Arial', sans-serif",
            cursor: 'pointer',
            transition: 'background-color 0.2s, color 0.2s',
            boxShadow: '0 6px 24px rgba(168,213,186,0.18)',
            letterSpacing: '2px',
            textShadow: '2px 2px 6px #f0d3db',
          }}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#f095c7a7')}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#f0d3dbe3')}
        >
          Level 2
        </button>
        <button
          onClick={() => handleLevelSelect('hard')}
          style={{
            padding: '32px 48px',
            backgroundColor: '#F0D3DB',
            color: '#222',
            border: 'none',
            borderRadius: '28px',
            fontSize: '2.2rem',
            fontWeight: '900',
            fontFamily: "'Luckiest Guy', 'Figtree', 'Arial', sans-serif",
            cursor: 'pointer',
            transition: 'background-color 0.2s, color 0.2s',
            boxShadow: '0 6px 24px rgba(168,213,186,0.18)',
            letterSpacing: '2px',
            textShadow: '2px 2px 6px #f0d3db',
          }}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#f095c7a7')}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#f0d3dbe3')}
        >
        Level 3
        </button>
      </div>
      {/* Bottom buttons */}
      <div style={{ position: 'absolute', bottom: '20px', left: '20px', right: '20px', display: 'flex', justifyContent: 'flex-start' }}>
        <button
          onClick={() => router.visit('/pilihan-materi-quiz')}
          style={{
            padding: '15px 30px',
            backgroundColor: '#b7e3e3',
            color: '#222',
            border: 'none',
            borderRadius: '20px',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          }}
        >
          Kembali
        </button>
      </div>
    </div>
  );
};

export default LevelQuiz;
