import { Head, router } from '@inertiajs/react';
import React from 'react';

const SoalLevel12: React.FC = () => {
    return (
        <>
            <Head title="Soal Level 1.2 - GeoQuest" />
            <div
                style={{
                    minHeight: '100vh',
                    backgroundColor: '#fcfaef',
                    padding: '50px',
                    fontFamily: "'Figtree', 'Arial', sans-serif",
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                }}
            >
                {/* Header */}
                <div
                    style={{
                        position: 'absolute',
                        top: '20px',
                        left: '20px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                    }}
                >
                    <span
                        style={{
                            color: '#222',
                            fontSize: '2.2rem',
                            fontWeight: '900',
                            letterSpacing: '-1px',
                        }}
                    >
                        GeoQuest
                    </span>
                    <img
                        src="/maskot.PNG"
                        alt="Maskot kecil"
                        style={{ width: '50px', height: 'auto' }}
                    />
                </div>
                {/* Question */}
                <div
                    style={{
                        marginTop: '100px',
                        textAlign: 'center',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '20px',
                    }}
                >
                    <img
                        src="/maskot.PNG"
                        alt="Maskot"
                        style={{ width: '100px', height: 'auto' }}
                    />
                    <h2
                        style={{
                            color: '#222',
                            fontSize: '2rem',
                            fontWeight: 'bold',
                        }}
                    >
                        Apa nama bangun datar ini?
                    </h2>
                </div>
                {/* Shape Image */}
                <div
                    style={{
                        marginTop: '50px',
                        textAlign: 'center',
                    }}
                >
                    <img
                        src="/jajargenjang.png"
                        alt="Bangun Datar"
                        style={{
                            width: '200px',
                            height: '200px',
                            border: '2px solid #b7e3e3',
                            borderRadius: '10px',
                        }}
                    />
                </div>
                {/* Answer Options */}
                <div
                    style={{
                        marginTop: '50px',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gap: '20px',
                        maxWidth: '600px',
                        margin: '50px auto',
                    }}
                >
                    <button
                        style={{
                            padding: '20px',
                            backgroundColor: '#b7e3e3',
                            color: '#222',
                            border: 'none',
                            borderRadius: '20px',
                            fontSize: '1.5rem',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                            transition: 'background-color 0.2s',
                        }}
                        onMouseOver={(e) =>
                            (e.currentTarget.style.backgroundColor = '#95c7a7')
                        }
                        onMouseOut={(e) =>
                            (e.currentTarget.style.backgroundColor = '#b7e3e3')
                        }
                    >
                        A. Persegi
                    </button>
                    <button
                        style={{
                            padding: '20px',
                            backgroundColor: '#b7e3e3',
                            color: '#222',
                            border: 'none',
                            borderRadius: '20px',
                            fontSize: '1.5rem',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                            transition: 'background-color 0.2s',
                        }}
                        onMouseOver={(e) =>
                            (e.currentTarget.style.backgroundColor = '#95c7a7')
                        }
                        onMouseOut={(e) =>
                            (e.currentTarget.style.backgroundColor = '#b7e3e3')
                        }
                    >
                        B. Lingkaran
                    </button>
                    <button
                        style={{
                            padding: '20px',
                            backgroundColor: '#b7e3e3',
                            color: '#222',
                            border: 'none',
                            borderRadius: '20px',
                            fontSize: '1.5rem',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                            transition: 'background-color 0.2s',
                        }}
                        onMouseOver={(e) =>
                            (e.currentTarget.style.backgroundColor = '#95c7a7')
                        }
                        onMouseOut={(e) =>
                            (e.currentTarget.style.backgroundColor = '#b7e3e3')
                        }
                    >
                        C. Segitiga
                    </button>
                    <button
                        style={{
                            padding: '20px',
                            backgroundColor: '#b7e3e3',
                            color: '#222',
                            border: 'none',
                            borderRadius: '20px',
                            fontSize: '1.5rem',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                            transition: 'background-color 0.2s',
                        }}
                        onMouseOver={(e) =>
                            (e.currentTarget.style.backgroundColor = '#95c7a7')
                        }
                        onMouseOut={(e) =>
                            (e.currentTarget.style.backgroundColor = '#b7e3e3')
                        }
                    >
                        D. Jajar Genjang
                    </button>
                </div>
                {/* Bottom buttons */}
                <div
                    style={{
                        position: 'fixed',
                        bottom: '20px',
                        left: '20px',
                        right: '20px',
                        display: 'flex',
                        justifyContent: 'space-between',
                    }}
                >
                    <button
                        onClick={() => router.visit('/soal-level1-1')}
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
                    <button
                        onClick={() => router.visit('/soal-level1-3')}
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
                        Lanjut
                    </button>
                </div>
            </div>
        </>
    );
};

export default SoalLevel12;
