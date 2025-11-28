import React from 'react';
import { Head, Link } from '@inertiajs/react';

const PilihanMateriQuiz: React.FC = () => {
    return (
        <>
            <Head title="Mulai Belajar - GeoQuest" />
            <div className="pmq-container">
                {/* Header */}
                <div className="pmq-header">
                    <span className="pmq-logo">GeoQuest</span>
        <img src="/maskot.PNG" alt="Maskot kecil" className="pmq-maskot-small" />
                </div>
                {/* Brain + speech bubble */}
                <div className="pmq-brain-row">
                    <div className="pmq-brain-illustration">
                        <img src="/maskot.PNG" alt="Maskot" className="pmq-maskot" />
                    </div>
                    <div className="pmq-speech">
                        Ayo, mulai belajar!
                    </div>
                </div>
                {/* Buttons */}
                <div className="pmq-buttons-row">
                    <Link href="/macam-bangun-datar" className="pmq-btn pmq-btn-materi">MATERI</Link>
                    <Link href="/level-quiz" className="pmq-btn pmq-btn-quiz">QUIZ</Link>
                </div>
                {/* Navigation Buttons */}
                <div className="pmq-navigation-buttons">
                    <Link href="/" className="pmq-nav-btn pmq-nav-btn-back">Kembali</Link>
                    <Link href="/macam-bangun-datar" className="pmq-nav-btn pmq-nav-btn-next">Lanjut</Link>
                </div>
            </div>
            <style dangerouslySetInnerHTML={{
                __html: `
                .pmq-container {
                    min-height: 100vh;
                    background: #fcfaef;
                    padding: 0;
                }
                .pmq-header {
                    display: flex;
                    align-items: center;
                    font-family: 'Figtree', 'Arial', sans-serif;
                    font-weight: 900;
                    font-size: 2.2rem;
                    padding: 18px 0 0 32px;
                    gap: 8px;
                }
                .pmq-logo {
                    color: #222;
                    font-size: 2.2rem;
                    font-weight: 900;
                    letter-spacing: -1px;
                }
                .pmq-logo-icon {
                    width: 50px;
                    height: 50px;
                    margin-left: 8px;
                }
                .pmq-brain-row {
                    display: flex;
                    align-items: flex-start;
                    gap: 32px;
                    margin-top: 18px;
                    margin-bottom: 32px;
                    justify-content: flex-start;
                    padding-left: 32px;
                }
                .pmq-brain-illustration {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .pmq-maskot {
                    width: 150px;
                    height: auto;
                }
                .pmq-maskot-small {
                    width: 50px;
                    height: auto;
                    margin-left: 12px;
                    vertical-align: middle;
                }
                .pmq-speech {
                    font-family: 'Figtree', 'Arial', sans-serif;
                    font-size: 1.45rem;
                    color: #222;
                    background: #fff;
                    border: 3px solid #222;
                    border-radius: 32px;
                    padding: 18px 38px;
                    margin-top: 18px;
                    margin-left: -18px;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.07);
                    position: relative;
                }
                .pmq-buttons-row {
                    display: flex;
                    gap: 32px;
                    margin-top: 38px;
                    justify-content: center;
                }
                .pmq-btn {
                    background: #b7e3e3;
                    color: #222;
                    font-family: 'Luckiest Guy', 'Figtree', 'Arial', sans-serif;
                    font-size: 2.2rem;
                    font-weight: 900;
                    border-radius: 28px;
                    padding: 32px 48px;
                    text-decoration: none;
                    box-shadow: 0 6px 24px rgba(168,213,186,0.18);
                    border: none;
                    outline: none;
                    transition: background 0.2s, color 0.2s;
                    cursor: pointer;
                    display: inline-block;
                    letter-spacing: 2px;
                    text-shadow: 2px 2px 6px #f0d3db;
                }
                .pmq-btn:hover, .pmq-btn:focus {
                    background: #95c7a7;
                    color: #222;
                }
                .pmq-navigation-buttons {
                    position: absolute;
                    bottom: 32px;
                    left: 32px;
                    right: 32px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                .pmq-nav-btn {
                    background: #b7e3e3;
                    color: #222;
                    font-family: 'Luckiest Guy', 'Figtree', 'Arial', sans-serif;
                    font-size: 1.8rem;
                    font-weight: 900;
                    border-radius: 50px;
                    padding: 18px 32px;
                    text-decoration: none;
                    box-shadow: 0 6px 24px rgba(168,213,186,0.18);
                    border: none;
                    outline: none;
                    transition: background 0.2s, color 0.2s;
                    cursor: pointer;
                    display: inline-block;
                    letter-spacing: 1px;
                    text-shadow: 2px 2px 6px #f0d3db;
                }
                .pmq-nav-btn:hover, .pmq-nav-btn:focus {
                    background: #95c7a7;
                    color: #222;
                }
                @media (max-width: 600px) {
                    .pmq-header {
                        font-size: 1.3rem;
                        padding-left: 10px;
                    }
                    .pmq-brain-row {
                        flex-direction: column;
                        gap: 18px;
                        align-items: center;
                        padding-left: 0;
                    }
                    .pmq-brain {
                        width: 70px;
                        height: 60px;
                    }
                    .pmq-brain-face {
                        width: 60px;
                        height: 38px;
                        left: 5px;
                    }
                    .pmq-brain-eyes::before,
                    .pmq-brain-eyes::after {
                        width: 10px;
                        height: 10px;
                    }
                    .pmq-brain-mouth {
                        width: 12px;
                        height: 4px;
                    }
                    .pmq-brain-book {
                        width: 28px;
                        height: 18px;
                        left: 12px;
                    }
                    .pmq-speech {
                        font-size: 1rem;
                        padding: 10px 18px;
                        margin-top: 8px;
                        margin-left: 0;
                    }
                    .pmq-buttons-row {
                        gap: 14px;
                        margin-top: 18px;
                    }
                    .pmq-btn {
                        font-size: 1.2rem;
                        padding: 14px 18px;
                        border-radius: 14px;
                    }
                    .pmq-navigation-buttons {
                        bottom: 18px;
                        left: 10px;
                        right: 10px;
                    }
                    .pmq-nav-btn {
                        font-size: 1.2rem;
                        padding: 12px 20px;
                        border-radius: 25px;
                    }
                }
                `
            }} />
        </>
    );
};

export default PilihanMateriQuiz;
