import React from 'react';
import { Head, Link } from '@inertiajs/react';

const QuizCongrats: React.FC = () => {
    return (
        <>
            <Head title="Selamat! - GeoQuest" />
            <div className="congrats-container">
                {/* Title */}
                <h2 className="congrats-title">SELAMAT!</h2>

                <p className="congrats-message">
                    Kamu telah menyelesaikan quiz level 1.2 dengan baik!
                </p>

                {/* ✅ Nilai (Kosong dulu) */}
                <div className="congrats-score-box">
                    <p className="congrats-score-text">Nilai kamu adalah</p>
                    <h3 className="congrats-score">—</h3>
                </div>

                {/* Navigation buttons */}
                <div className="congrats-navigation-row">
                    <Link href="/pilihan-materi-quiz" className="congrats-nav-button congrats-back-button">Kembali</Link>
                    <Link href="/level-quiz" className="congrats-nav-button congrats-next-button">Lanjut</Link>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .congrats-container {
                    min-height: 100vh;
                    background: #fcfaef;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    padding-top: 32px;
                }
                .congrats-title {
                    font-family: 'Figtree', 'Arial', sans-serif;
                    font-size: 3rem;
                    font-weight: 900;
                    color: #e39bb3;
                    text-align: center;
                    margin-bottom: 20px;
                    letter-spacing: 2px;
                    text-shadow: 2px 2px 6px #f0d3db;
                }
                .congrats-message {
                    font-family: 'Figtree', 'Arial', sans-serif;
                    font-size: 1.5rem;
                    color: #222;
                    text-align: center;
                    margin-bottom: 20px;
                    line-height: 1.7;
                }

                /* ✅ Box Nilai */
                .congrats-score-box {
                    background: #fff3cd;
                    border-radius: 20px;
                    padding: 20px 40px;
                    text-align: center;
                    margin-bottom: 28px;
                    box-shadow: 0 6px 20px rgba(0,0,0,0.08);
                }
                .congrats-score-text {
                    font-size: 1.1rem;
                    font-weight: 600;
                    margin-bottom: 6px;
                    color: #444;
                }
                .congrats-score {
                    font-size: 2.5rem;
                    font-weight: 900;
                    color: #999;
                }

                .congrats-navigation-row {
                    width: 100%;
                    max-width: 340px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin: 0 auto 32px auto;
                }
                .congrats-nav-button {
                    background: #a8d5ba;
                    color: #222;
                    font-weight: 700;
                    font-size: 1.15rem;
                    border-radius: 32px;
                    padding: 14px 38px;
                    text-decoration: none;
                    box-shadow: 0 6px 24px rgba(168,213,186,0.18);
                    border: none;
                    outline: none;
                    transition: background 0.2s, color 0.2s;
                    cursor: pointer;
                    display: inline-block;
                }
                .congrats-nav-button:hover, .congrats-nav-button:focus {
                    background: #95c7a7;
                    color: #222;
                }
                @media (max-width: 600px) {
                    .congrats-title {
                        font-size: 2rem;
                        margin-bottom: 14px;
                    }
                    .congrats-message {
                        font-size: 1.2rem;
                    }
                    .congrats-score {
                        font-size: 2rem;
                    }
                    .congrats-navigation-row {
                        max-width: 98vw;
                        margin-bottom: 18px;
                    }
                    .congrats-nav-button {
                        font-size: 0.95rem;
                        padding: 10px 18px;
                        border-radius: 18px;
                    }
                }
                `
            }} />
        </>
    );
};

export default QuizCongrats;
